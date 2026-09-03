type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown;
};

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });

const escapeHtml = (value: string) =>
  value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;',
    };

    return entities[character];
  });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > 20_000) {
    return json({ error: 'El mensaje es demasiado largo.' }, 413);
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'Formato de solicitud no válido.' }, 415);
  }

  let payload: ContactPayload;
  try {
    payload = await request.json<ContactPayload>();
  } catch {
    return json({ error: 'No se pudo leer el mensaje.' }, 400);
  }

  if (typeof payload.company === 'string' && payload.company.trim()) {
    return json({ ok: true });
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    name.length < 2 ||
    name.length > 100 ||
    !emailPattern.test(email) ||
    email.length > 254 ||
    message.length < 10 ||
    message.length > 5_000
  ) {
    return json({ error: 'Revisa los datos ingresados e inténtalo nuevamente.' }, 400);
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

  const resendResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': crypto.randomUUID(),
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `Nuevo mensaje del portafolio — ${name}`,
      text: `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`,
      html: `<h2>Nuevo mensaje desde tu portafolio</h2><p><strong>Nombre:</strong> ${safeName}</p><p><strong>Correo:</strong> ${safeEmail}</p><p><strong>Mensaje:</strong></p><p>${safeMessage}</p>`,
    }),
  });

  if (!resendResponse.ok) {
    const errorBody = (await resendResponse.json().catch(() => ({}))) as {
      name?: string;
      message?: string;
    };
    console.error(
      JSON.stringify({
        event: 'resend_email_failed',
        status: resendResponse.status,
        errorName: errorBody.name,
        errorMessage: errorBody.message,
      }),
    );
    return json({ error: 'No pudimos enviar el mensaje. Inténtalo más tarde.' }, 502);
  }

  return json({ ok: true });
};
