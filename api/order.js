import { metric } from '@vercel/functions';

const VN_PHONE_REGEX = /^(0|\+84)[35789]\d{8}$/;

function sanitize(value, maxLen = 500) {
  return String(value ?? '').trim().slice(0, maxLen);
}

export async function POST(request) {
  const startedAt = performance.now();

  let body;
  try {
    body = await request.json();
  } catch {
    metric('orders.submitted', 1, { outcome: 'invalid_json' });
    return Response.json(
      { ok: false, error: 'Dữ liệu đơn hàng không hợp lệ.' },
      { status: 400 }
    );
  }

  const code = sanitize(body.code || `PET-${Math.floor(1000 + Math.random() * 9000)}`, 32);
  const name = sanitize(body.name, 120);
  const phone = sanitize(body.phone, 32);
  const phoneDigits = phone.replace(/[\s.\-()]/g, '');
  const address = sanitize(body.address, 300);
  const note = sanitize(body.note, 500);
  const shippingText = sanitize(body.shippingText, 120);
  const sourceUrl = sanitize(body.sourceUrl, 300);
  const items = Array.isArray(body.items) ? body.items.slice(0, 20) : [];
  const subtotal = Number(body.subtotal) || 0;

  if (!name || !VN_PHONE_REGEX.test(phoneDigits) || address.length < 5 || items.length === 0) {
    metric('orders.submitted', 1, { outcome: 'validation_error' });
    return Response.json(
      { ok: false, error: 'Vui lòng điền đầy đủ họ tên, SĐT hợp lệ và địa chỉ nhận hàng.' },
      { status: 400 }
    );
  }

  const normalizedItems = items.map((it) => ({
    key: sanitize(it.key, 64),
    label: sanitize(it.label, 160),
    qty: Math.max(1, Math.min(99, Number(it.qty) || 1)),
    unitPrice: Number(it.unitPrice) || 0,
    lineTotal: Number(it.lineTotal) || 0
  }));

  const payload = {
    code,
    createdAtIso: new Date().toISOString(),
    name,
    phone: phoneDigits,
    address,
    note,
    items: normalizedItems,
    itemsText: normalizedItems
      .map((it) => `${it.qty} x ${it.label} (${it.lineTotal.toLocaleString('vi-VN')}đ)`)
      .join(' | '),
    totalQty: normalizedItems.reduce((sum, it) => sum + it.qty, 0),
    subtotal,
    shippingText,
    sourceUrl
  };

  // Always log order summary to Vercel Runtime Logs as backup safety net
  console.log('[ORDER_RECEIVED]', JSON.stringify({
    code: payload.code,
    totalQty: payload.totalQty,
    subtotal: payload.subtotal
  }));

  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    metric('orders.submitted', 1, { outcome: 'not_configured' });
    return Response.json({
      ok: true,
      savedToSheet: false,
      reason: 'not_configured',
      code
    });
  }

  const sheetStart = performance.now();
  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: AbortSignal.timeout(15000)
    });

    const upstreamText = await upstream.text().catch(() => '');
    let upstreamJson = null;
    try {
      upstreamJson = JSON.parse(upstreamText);
    } catch {
      upstreamJson = null;
    }

    const sheetOk = upstream.ok && Boolean(upstreamJson?.ok);
    const sheetDuration = performance.now() - sheetStart;
    metric('orders.sheet_duration_ms', sheetDuration, {
      outcome: sheetOk ? 'success' : 'http_error'
    });

    if (!sheetOk) {
      console.error('[SHEET_WEBHOOK_ERROR]', upstream.status, upstreamText.slice(0, 300));
      metric('orders.submitted', 1, { outcome: 'sheet_error' });
      return Response.json({
        ok: true,
        savedToSheet: false,
        reason: 'upstream_error',
        code
      });
    }

    metric('orders.submitted', 1, { outcome: 'saved' });
    metric('orders.duration_ms', performance.now() - startedAt, { outcome: 'saved' });

    return Response.json({
      ok: true,
      savedToSheet: true,
      sheetRow: upstreamJson.row ?? null,
      code
    });
  } catch (err) {
    console.error('[SHEET_WEBHOOK_EXCEPTION]', err?.message || err);
    metric('orders.submitted', 1, { outcome: 'sheet_error' });
    metric('orders.sheet_duration_ms', performance.now() - sheetStart, { outcome: 'exception' });
    return Response.json({
      ok: true,
      savedToSheet: false,
      reason: 'network_error',
      code
    });
  }
}

export async function GET() {
  return Response.json({
    ok: true,
    service: 'day-nhua-pet-order-api',
    sheetConfigured: Boolean(process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim())
  });
}
