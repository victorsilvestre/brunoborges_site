import { NextRequest, NextResponse } from 'next/server';
import { BREVO_CAMPAIGNS } from '@/lib/brevo/campaigns';
import {
  resolveBrevoError,
  invalidPhoneFeedback,
  BREVO_ERROR_MAP,
  BREVO_SUCCESS,
  INTERNAL_ERROR_MAP,
} from '@/lib/brevo/errors';
import { toE164 } from '@/lib/phone-international';
import { UTM_KEYS } from '@/lib/utm';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Espelha o lead na planilha via webhook do n8n.
 * Nunca lança erro: uma falha aqui não pode impedir o cadastro da pessoa.
 */
async function sendLeadToSheet(lead: {
  nome: string;
  email: string;
  whatsapp: string;
  source: string;
  utm: Record<string, string>;
}): Promise<void> {
  const url = process.env.N8N_WEBHOOK_URL;
  const secret = process.env.N8N_WEBHOOK_SECRET;
  if (!url || !secret) return;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-webhook-secret': secret,
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      console.error('[n8n] Webhook respondeu com status', res.status);
    }
  } catch (err) {
    console.error('[n8n] Falha ao enviar lead para a planilha:', err);
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ error: 'Requisição inválida.' }, { status: 400 });
  }

  const { nome, email, whatsapp, country, source, utm } = body as {
    nome?: string;
    email?: string;
    whatsapp?: string;
    /** Sigla do país do telefone. Sem ela, assume Brasil. */
    country?: string;
    source?: string;
    utm?: Record<string, unknown>;
  };

  const utmAttributes: Record<string, string> = {};
  const utmClean: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = utm?.[key];
    if (typeof value === 'string' && value.trim()) {
      const clean = value.trim().slice(0, 200);
      utmAttributes[key.toUpperCase()] = clean;
      utmClean[key] = clean;
    }
  }

  if (!nome?.trim() || !email?.trim() || !whatsapp?.trim() || !source?.trim()) {
    return NextResponse.json({ ok: false, feedback: INTERNAL_ERROR_MAP.missing_fields });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, feedback: INTERNAL_ERROR_MAP.invalid_email });
  }

  const resolved = toE164(whatsapp, country);
  if (!resolved?.phone) {
    const feedback = resolved ? invalidPhoneFeedback(resolved.country) : INTERNAL_ERROR_MAP.invalid_whatsapp;
    return NextResponse.json({ ok: false, feedback });
  }
  const { phone } = resolved;

  const campaign = BREVO_CAMPAIGNS[source];
  if (!campaign) {
    return NextResponse.json({ ok: false, feedback: INTERNAL_ERROR_MAP.server_error }, { status: 400 });
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, feedback: INTERNAL_ERROR_MAP.server_error }, { status: 500 });
  }

  const listId = Number(process.env[campaign.listIdEnv]);
  if (!listId || isNaN(listId)) {
    return NextResponse.json({ ok: false, feedback: INTERNAL_ERROR_MAP.server_error }, { status: 500 });
  }

  const brevoRes = await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      attributes: {
        NOME: nome.trim(),
        WHATSAPP: phone,
        SMS: phone,
        ...utmAttributes,
      },
      listIds: [listId],
      updateEnabled: true,
    }),
  });

  if (brevoRes.status === 204 || brevoRes.status === 201) {
    await sendLeadToSheet({
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      whatsapp: phone,
      source,
      utm: utmClean,
    });
    return NextResponse.json({ ok: true, feedback: BREVO_SUCCESS });
  }

  const errBody = await brevoRes.json().catch(() => ({})) as { code?: string; message?: string };
  console.error('[Brevo] Erro ao criar contato:', errBody);

  const mapped = resolveBrevoError(errBody.code ?? 'unknown', errBody.message ?? '');
  const feedback =
    mapped === BREVO_ERROR_MAP.invalid_parameter_phone ? invalidPhoneFeedback(resolved.country) : mapped;

  return NextResponse.json({ ok: false, feedback }, { status: 200 });
}
