import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy');

// Escapa caracteres HTML para evitar inyección en el cuerpo del email
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, facility, message } = body;

    if (!name || !email || !facility || !message) {
      return NextResponse.json({ error: 'Faltan campos requeridos' }, { status: 400 });
    }

    if (typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Correo electrónico inválido' }, { status: 400 });
    }

    // Sanitizar antes de insertar en el HTML del email
    const safeName = escapeHtml(String(name));
    const safeFacility = escapeHtml(String(facility));
    const safeMessage = escapeHtml(String(message)).replace(/\n/g, '<br/>');

    // Enviar el correo electrónico
    const { data, error } = await resend.emails.send({
      from: 'Agendio <contacto@agendio.cl>',
      to: 'contacto@agendio.cl',
      replyTo: String(email),
      subject: `Nueva Cotización: ${safeFacility}`,
      html: `
        <h2>Nueva solicitud de cotización recibida</h2>
        <p><strong>Nombre:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${escapeHtml(String(email))}</p>
        <p><strong>Alojamiento:</strong> ${safeFacility}</p>
        <br/>
        <h3>Mensaje:</h3>
        <p>${safeMessage}</p>
  `,
});

    if (error) {
      console.error('Error desde Resend:', error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error('Error general enviando cotización:', err);
    return NextResponse.json({ error: 'Error interno del servidor al enviar el correo' }, { status: 500 });
  }
}
