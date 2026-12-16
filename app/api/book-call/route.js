export async function POST(request) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const requiredFields = [
    'fullName',
    'email',
    'phone',
    'service',
    'source',
  ];
  const missingField = requiredFields.find(
    (field) => typeof payload[field] !== 'string' || !payload[field].trim(),
  );
  const businessName =
    typeof payload.businessName === 'string' && payload.businessName.trim()
      ? payload.businessName.trim()
      : 'Not provided';

  if (missingField) {
    return Response.json(
      { error: 'Please complete all required fields.' },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return Response.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 },
    );
  }

  if (payload.website) {
    return Response.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient =
    process.env.BOOKING_NOTIFICATION_EMAIL || 'srilathajeedimalla@gmail.com';
  const from = process.env.BOOKING_FROM_EMAIL || 'White Sea Labs <onboarding@resend.dev>';

  if (!apiKey) {
    console.error(
      'Resend email delivery is not configured: set RESEND_API_KEY.',
    );
    return Response.json(
      { error: 'The form is temporarily unavailable. Please try again later.' },
      { status: 503 },
    );
  }

  const safeText = (value) => String(value).replace(/[<>]/g, '');
  let response;
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: payload.email,
        subject: `New consultation request from ${safeText(payload.fullName)}`,
        text: [
          'New White Sea Labs consultation request',
          '',
          `Full name: ${payload.fullName}`,
          `Email: ${payload.email}`,
          `Phone: ${payload.phone}`,
          `Company / Business: ${businessName}`,
          `Service: ${payload.service}`,
          `Referral source: ${payload.source}`,
        ].join('\n'),
      }),
    });
  } catch (error) {
    console.error('Resend request failed:', error);
    return Response.json(
      { error: 'Your request could not be sent. Please try again or email us directly.' },
      { status: 502 },
    );
  }

  if (!response.ok) {
    const detail = await response.text();
    console.error('Resend rejected the consultation email:', detail);
    return Response.json(
      { error: 'Your request could not be sent. Please try again or email us directly.' },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
