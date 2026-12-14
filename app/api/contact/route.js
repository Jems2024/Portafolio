import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const RESEND_API_URL = 'https://api.resend.com/emails'
const DEFAULT_EMAIL_FROM = 'Jared Durón Portfolio <onboarding@resend.dev>'
const DEFAULT_CONTACT_TO = 'jaredmisaelduron@gmail.com'
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function json(data, status = 200) {
  return NextResponse.json(data, { status })
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function firstValue(body, keys) {
  for (const key of keys) {
    if (body?.[key] !== undefined && body?.[key] !== null) {
      return String(body[key]).trim()
    }
  }
  return ''
}

function normalizeContact(body) {
  return {
    name: firstValue(body, ['name', 'nombre']),
    email: firstValue(body, ['email']),
    message: firstValue(body, ['message', 'mensaje']),
    company: firstValue(body, ['company', 'empresa']),
    phone: firstValue(body, ['phone', 'telefono', 'teléfono']),
    budget: firstValue(body, ['budget', 'presupuesto']),
    timeline: firstValue(body, ['timeline', 'plazo']),
    projectType: firstValue(body, ['projectType', 'tipoProyecto', 'tipo_proyecto']),
    locale: firstValue(body, ['locale']) || 'es',
    honeypot: firstValue(body, ['_honey', 'website_url_trap']),
  }
}

function buildLeadEmail(contact) {
  const rows = [
    ['Nombre', contact.name],
    ['Email', contact.email],
    ['Tipo de proyecto', contact.projectType || 'General'],
    ['Presupuesto estimado', contact.budget || 'A definir'],
    ['Plazo estimado', contact.timeline || 'A definir'],
    ['Empresa / Agencia', contact.company || 'No indicada'],
    ['Teléfono / WhatsApp', contact.phone || 'No indicado'],
    ['Idioma', (contact.locale || 'es').toUpperCase()],
  ]

  const text = [
    `Nuevo proyecto desde el portafolio — ${contact.name}`,
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Mensaje:',
    contact.message,
  ].join('\n')

  const htmlRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 16px 10px 0;border-bottom:1px solid #E5E5EA;font-size:12px;font-weight:600;color:#6E6E73;width:38%">${escapeHtml(label)}</td>
          <td style="padding:10px 0;border-bottom:1px solid #E5E5EA;font-size:14px;font-weight:600;color:#1D1D1F">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('')

  const html = `
    <div style="background-color:#F5F5F7;padding:36px 18px;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','Helvetica Neue',Arial,sans-serif;color:#1D1D1F;line-height:1.55">
      <div style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border-radius:24px;padding:36px;border:1px solid #E5E5EA">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.18em;color:#EC9731;text-transform:uppercase;margin-bottom:8px">
          PORTAFOLIO · NUEVA CONSULTA
        </div>
        <h1 style="font-size:24px;font-weight:700;letter-spacing:-0.02em;color:#1D1D1F;margin:0 0 24px">
          ${escapeHtml(contact.name)}${contact.projectType ? ` — ${escapeHtml(contact.projectType)}` : ''}
        </h1>
        <table style="width:100%;border-collapse:collapse;margin-bottom:24px">${htmlRows}</table>
        <div style="margin-top:20px">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#6E6E73;margin-bottom:8px">
            Detalles del proyecto
          </div>
          <div style="white-space:pre-wrap;background:#F5F5F7;padding:18px 20px;border-radius:16px;font-size:15px;color:#1D1D1F;line-height:1.65">${escapeHtml(contact.message)}</div>
        </div>
        <div style="margin-top:28px">
          <a href="mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(`Re: ${contact.projectType || 'Proyecto audiovisual'} — Jared Durón`)}" style="display:inline-block;background-color:#1D1D1F;color:#FFFFFF;font-weight:600;font-size:13px;padding:12px 24px;border-radius:9999px;text-decoration:none">
            Responder a ${escapeHtml(contact.name)}
          </a>
        </div>
      </div>
    </div>
  `

  return { text, html }
}

function buildAutoReplyEmail(contact) {
  const isEn = contact.locale === 'en'
  const isCa = contact.locale === 'ca'

  const subject = isEn
    ? 'Jared Durón — Inquiry received'
    : isCa
      ? 'Jared Durón — Consulta rebuda'
      : 'Jared Durón — He recibido tu consulta'

  const title = isEn
    ? `Thank you, ${escapeHtml(contact.name)}.`
    : isCa
      ? `Gràcies, ${escapeHtml(contact.name)}.`
      : `Gracias por escribir, ${escapeHtml(contact.name)}.`

  const p1 = isEn
    ? `I have received your details regarding <strong>${escapeHtml(contact.projectType || 'your project')}</strong>.`
    : isCa
      ? `He rebut la informació sobre <strong>${escapeHtml(contact.projectType || 'el teu projecte')}</strong>.`
      : `He recibido correctamente los detalles sobre <strong>${escapeHtml(contact.projectType || 'tu proyecto')}</strong>.`

  const p2 = isEn
    ? 'I will review your brief, timeline and requirements and reply within 24 hours.'
    : isCa
      ? 'Revisaré el brief, terminis i requisits i et respondré en menys de 24 hores.'
      : 'Revisaré el brief, plazos y requerimientos y te responderé personalmente en menos de 24 horas.'

  const text = [
    subject,
    '',
    p1.replace(/<[^>]+>/g, ''),
    p2,
    '',
    'Jared Durón — Filmmaker & Graphic Designer · Barcelona',
    'WhatsApp: +34 637 43 42 35 · jaredmisaelduron@gmail.com',
  ].join('\n')

  const html = `
    <div style="background-color:#07080C;padding:36px 20px;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','Helvetica Neue',Arial,sans-serif;color:#F5F5F7;line-height:1.6">
      <div style="max-width:560px;margin:0 auto;background-color:#0F1322;border:1px solid rgba(255,255,255,0.1);border-radius:24px;padding:36px">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.18em;color:#EC9731;text-transform:uppercase;margin-bottom:12px">JARED DURÓN · BARCELONA</div>
        <h1 style="font-size:24px;font-weight:700;letter-spacing:-0.02em;color:#FFFFFF;margin:0 0 18px;line-height:1.25">${title}</h1>
        <p style="font-size:15px;color:#D2D2D7;margin:0 0 14px">${p1}</p>
        <p style="font-size:15px;color:#A1A1A6;margin:0 0 28px">${p2}</p>
        <div style="padding:16px 20px;background-color:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:16px;margin-bottom:26px">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.14em;color:#86868B;margin-bottom:4px">${isEn ? 'Direct line' : isCa ? 'Línia directa' : 'Contacto directo'}</div>
          <div style="font-size:14px;color:#FFFFFF;font-weight:600">+34 637 43 42 35 · jaredmisaelduron@gmail.com</div>
        </div>
        <a href="https://wa.me/34637434235" style="display:inline-block;background-color:#EC9731;color:#000000;font-weight:700;font-size:13px;padding:13px 26px;border-radius:9999px;text-decoration:none">
          ${isEn ? 'Message on WhatsApp' : isCa ? 'Escriure per WhatsApp' : 'Hablar por WhatsApp'}
        </a>
      </div>
    </div>
  `

  return { subject, text, html }
}

function readableResendError(payload, fallback) {
  if (!payload) return fallback
  if (typeof payload === 'string') return payload
  return payload.message || payload.error || payload.name || fallback
}

function getSmtpTransporter() {
  const host = process.env.SMTP_HOST
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!host || !user || !pass) return null

  const port = Number(process.env.SMTP_PORT || 587)
  const secure = process.env.SMTP_SECURE === 'true' || port === 465

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  })
}

async function sendViaResend({ apiKey, from, to, replyTo, subject, text, html }) {
  const res = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: Array.isArray(to) ? to : [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      text,
      html,
    }),
  })
  const payload = await res.json().catch(() => null)
  if (!res.ok) {
    throw new Error(readableResendError(payload, `Resend status ${res.status}`))
  }
  return { transport: 'resend', id: payload?.id || null }
}

async function sendViaSmtp({ transporter, from, to, replyTo, subject, text, html }) {
  const info = await transporter.sendMail({
    from,
    to,
    ...(replyTo ? { replyTo } : {}),
    subject,
    text,
    html,
  })
  return { transport: 'smtp', id: info?.messageId || null }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 })
}

export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid JSON body' }, 400)
  }

  const contact = normalizeContact(body)

  // Silent success for spam bots filling hidden honeypot field
  if (contact.honeypot) {
    return json({ ok: true, filtered: true })
  }

  if (!contact.name || !contact.email || !contact.message) {
    return json({ error: 'Missing required fields: name, email and message are required' }, 400)
  }

  if (!EMAIL_REGEX.test(contact.email)) {
    return json({ error: 'Invalid email format' }, 400)
  }

  const resendApiKey = process.env.RESEND_API_KEY
  const smtpTransporter = getSmtpTransporter()
  const contactToEmail =
    process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER || DEFAULT_CONTACT_TO
  const resendFrom = process.env.EMAIL_FROM || DEFAULT_EMAIL_FROM
  const smtpFrom =
    process.env.SMTP_FROM || `Jared Durón Portfolio <${process.env.SMTP_USER || DEFAULT_CONTACT_TO}>`

  if (!resendApiKey && !smtpTransporter) {
    return json(
      { error: 'Server email transport is not configured (missing RESEND_API_KEY or SMTP credentials)' },
      500
    )
  }

  const leadSubject = `Nuevo proyecto: ${contact.name}${contact.projectType ? ` · ${contact.projectType}` : ''}`
  const { text, html } = buildLeadEmail(contact)

  let delivery = null
  const errors = []

  // Strategy: try SMTP first when configured (supports full reply-to + external auto-replies),
  // otherwise or on error use Resend, and vice-versa so neither single point of failure drops a lead.
  if (smtpTransporter) {
    try {
      delivery = await sendViaSmtp({
        transporter: smtpTransporter,
        from: smtpFrom,
        to: contactToEmail,
        replyTo: contact.email,
        subject: leadSubject,
        text,
        html,
      })
    } catch (err) {
      errors.push(`SMTP: ${err.message}`)
    }
  }

  if (!delivery && resendApiKey) {
    try {
      delivery = await sendViaResend({
        apiKey: resendApiKey,
        from: resendFrom,
        to: contactToEmail,
        replyTo: contact.email,
        subject: leadSubject,
        text,
        html,
      })
    } catch (err) {
      errors.push(`Resend: ${err.message}`)
    }
  }

  if (!delivery) {
    return json(
      {
        error: 'Could not deliver contact email',
        detail: errors.join(' | ') || 'Unknown transport error',
      },
      502
    )
  }

  // Best-effort auto-reply to the client (never blocks lead delivery)
  let autoReplySent = false
  try {
    const autoReply = buildAutoReplyEmail(contact)
    if (smtpTransporter) {
      await sendViaSmtp({
        transporter: smtpTransporter,
        from: smtpFrom,
        to: contact.email,
        replyTo: contactToEmail,
        subject: autoReply.subject,
        text: autoReply.text,
        html: autoReply.html,
      })
      autoReplySent = true
    } else if (resendApiKey && process.env.EMAIL_FROM && !resendFrom.includes('onboarding@resend.dev')) {
      await sendViaResend({
        apiKey: resendApiKey,
        from: resendFrom,
        to: contact.email,
        replyTo: contactToEmail,
        subject: autoReply.subject,
        text: autoReply.text,
        html: autoReply.html,
      })
      autoReplySent = true
    }
  } catch (autoErr) {
    console.warn('Auto-reply skipped:', autoErr.message)
  }

  return json({
    ok: true,
    id: delivery.id,
    transport: delivery.transport,
    autoReplySent,
  })
}
