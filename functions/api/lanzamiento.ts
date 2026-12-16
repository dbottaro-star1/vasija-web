/**
 * /api/lanzamiento: the one-time "Vasija ya está en las tiendas" email to the waitlist (src/correo/lanzamiento.ts),
 * through Resend's batch endpoint. One email per person, each addressed only to them.
 *
 * - GET: how many people are still waiting for it and how many already got it. Counts only, never addresses.
 * - POST {"confirmar": "prueba"}: one copy to hola@vasija.app, to see it in a real inbox.
 * - POST {"confirmar": "enviar a la lista"}: sends it to everyone in lista_espera who has not had it yet and records
 *   them in avisos_lanzamiento, so a second call sends nothing new. Resend also gets an Idempotency-Key.
 *
 * Remove this file once the launch email is out. Nothing here logs an email or a name.
 */

import { lanzamiento } from '../../src/correo/lanzamiento';

interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<unknown>;
  all<T>(): Promise<{ results: T[] }>;
  first<T>(): Promise<T | null>;
}
interface Env {
  DB: { prepare(query: string): D1Statement; batch(statements: D1Statement[]): Promise<unknown> };
  RESEND_API_KEY?: string;
}
type Ctx = { request: Request; env: Env };

const REMITENTE = '"Vasija - Crecimiento personal" <hola@send.vasija.app>';
const RESPONDER_A = 'hola@vasija.app';
const LOTE = 100; // Resend's batch limit

const json = (datos: unknown, status = 200) =>
  new Response(JSON.stringify(datos), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

async function prepararTabla(env: Env): Promise<void> {
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS avisos_lanzamiento (email TEXT PRIMARY KEY, enviado TEXT NOT NULL DEFAULT (strftime('%Y-%m-%d %H:%M:%S', 'now')))",
  ).run();
}

async function pendientes(env: Env): Promise<{ email: string; nombre: string | null }[]> {
  const { results } = await env.DB.prepare(
    'SELECT email, nombre FROM lista_espera WHERE email NOT IN (SELECT email FROM avisos_lanzamiento) ORDER BY id',
  ).all<{ email: string; nombre: string | null }>();
  return results;
}

function correo(para: string, nombre: string | null) {
  const { asunto, html, texto } = lanzamiento(nombre);
  return {
    from: REMITENTE,
    to: [para],
    reply_to: RESPONDER_A,
    subject: asunto,
    html,
    text: texto,
    headers: { 'List-Unsubscribe': `<mailto:${RESPONDER_A}?subject=Sacarme%20de%20la%20lista>` },
  };
}

async function enviarLote(env: Env, correos: ReturnType<typeof correo>[], clave: string): Promise<boolean> {
  const respuesta = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': clave,
    },
    body: JSON.stringify(correos),
  });
  return respuesta.ok;
}

export async function onRequestGet({ env }: Ctx): Promise<Response> {
  await prepararTabla(env);
  const avisados = await env.DB.prepare('SELECT COUNT(*) AS n FROM avisos_lanzamiento').first<{ n: number }>();
  return json({ pendientes: (await pendientes(env)).length, avisados: avisados?.n ?? 0 });
}

export async function onRequestPost({ request, env }: Ctx): Promise<Response> {
  if (!env.RESEND_API_KEY) return json({ error: 'Falta RESEND_API_KEY' }, 500);
  const { confirmar } = (await request.json().catch(() => ({}))) as { confirmar?: string };

  if (confirmar === 'prueba') {
    const ok = await enviarLote(env, [correo(RESPONDER_A, 'Dani')], `lanzamiento-prueba-${Date.now()}`);
    return json({ prueba: ok }, ok ? 200 : 502);
  }
  if (confirmar !== 'enviar a la lista') return json({ error: 'Falta la confirmación' }, 400);

  await prepararTabla(env);
  const lista = await pendientes(env);
  let enviados = 0;
  for (let i = 0; i < lista.length; i += LOTE) {
    const lote = lista.slice(i, i + LOTE);
    const clave = `lanzamiento-2026-12-${lote.map((p) => p.email).join(',').length}-${i}-${lote.length}`;
    if (
      !(await enviarLote(
        env,
        lote.map((p) => correo(p.email, p.nombre)),
        clave,
      ))
    ) {
      return json({ enviados, error: 'Resend no aceptó un lote' }, 502);
    }
    await env.DB.batch(
      lote.map((p) => env.DB.prepare('INSERT OR IGNORE INTO avisos_lanzamiento (email) VALUES (?)').bind(p.email)),
    );
    enviados += lote.length;
  }
  return json({ enviados });
}
