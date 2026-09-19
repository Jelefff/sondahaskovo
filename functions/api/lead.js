const PHONE = /^(?:\+359|0)8[7-9]\d{7}$/;

export async function onRequestPost({ request, env }) {
  const type = request.headers.get('content-type') || '';
  if (!type.includes('application/json')) return json({ ok: false, error: 'Невалиден формат.' }, 415);
  let data;
  try { data = await request.json(); } catch { return json({ ok: false, error: 'Невалидни данни.' }, 400); }
  const name = clean(data.name, 100);
  const phone = clean(data.phone, 32).replace(/[\s()-]/g, '');
  const locality = clean(data.locality, 120);
  const message = clean(data.message, 1500);
  const consent = data.consent === true;
  const startedAt = Number(data.startedAt);
  if (!PHONE.test(phone) || !locality || !consent) return json({ ok: false, error: 'Проверете телефона, населеното място и съгласието.' }, 400);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 2500 || Date.now() - startedAt > 7200000) return json({ ok: false, error: 'Запитването не премина проверката.' }, 400);
  const createdAt = new Date().toISOString();
  const url = new URL(request.url);
  const referrer = clean(request.headers.get('referer') || '', 500);
  const source = clean(url.searchParams.get('utm_source') || '', 120);
  const medium = clean(url.searchParams.get('utm_medium') || '', 120);
  const campaign = clean(url.searchParams.get('utm_campaign') || '', 120);
  const result = await env.LEAD_LEDGER.prepare('INSERT INTO leads (created_at,name,phone,locality,message,landing_page,referrer,source,medium,campaign,status) VALUES (?,?,?,?,?,?,?,?,?,?,?)').bind(createdAt,name,phone,locality,message,url.pathname,referrer,source,medium,campaign,'NEW').run();
  if (!result.success) return json({ ok: false, error: 'Запитването не беше записано.' }, 500);
  const text = ['SONDA HASKOVO — НОВО ЗАПИТВАНЕ','',`Име: ${name || '—'}`,`Телефон: ${phone}`,`Населено място: ${locality}`,`Описание: ${message || '—'}`,`Страница: ${url.pathname}`,`Източник: ${source || '—'} / ${referrer || '—'}`,`Час: ${createdAt}`].join('\n');
  const telegram = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({chat_id:env.TELEGRAM_CHAT_ID,text}) });
  if (!telegram.ok) return json({ ok: false, error: 'Запитването не беше изпратено.' }, 502);
  return json({ ok: true, message: 'Запитването е изпратено.' });
}
function clean(v,max){return typeof v==='string'?v.trim().replace(/\s+/g,' ').slice(0,max):''}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json;charset=UTF-8','cache-control':'no-store'}})}
