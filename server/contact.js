const maxBytes = 24000;

async function readFields(req) {
  let body = req.body;
  if (body === undefined) {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > maxBytes) throw new Error('Too large');
      chunks.push(chunk);
    }
    body = Buffer.concat(chunks).toString('utf8');
  }
  if (typeof body === 'string') {
    if (Buffer.byteLength(body) > maxBytes) throw new Error('Too large');
    body = JSON.parse(body);
  }
  const name = body?.name?.trim();
  const email = body?.email?.trim();
  const message = body?.message?.trim();
  if (!name || name.length > 100 || !email || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || message.length > 2500) {
    throw new Error('Invalid fields');
  }
  return { name, email, message };
}

export async function handleContact(req, res, env, saveLocal) {
  function reply(status, payload) {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(payload));
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(405, { error: 'Submit the contact form to send an inquiry.' });
  }
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') {
    return reply(415, { error: 'Please submit the form as JSON.' });
  }
  let fields;
  try {
    fields = await readFields(req);
  } catch {
    return reply(400, { error: 'Enter your name, a valid email address, and project details.' });
  }
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = env;
  try {
    if (!RESEND_API_KEY && !CONTACT_FROM && !CONTACT_TO && saveLocal) {
      await saveLocal(fields);
      return reply(201, { received: true, local: true });
    }
    if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
      return reply(503, { error: 'Email delivery is unavailable. Please try again later.' });
    }
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: fields.email,
        subject: 'Kernbeam project inquiry',
        text: `From: ${fields.name} <${fields.email}>\n\n${fields.message}`,
      }),
    });
    if (!response.ok || !(await response.json()).id) throw new Error('Delivery failed');
    return reply(200, { received: true });
  } catch {
    return reply(502, { error: 'We could not confirm delivery. Please try again later.' });
  }
}
