// api/personal/login.js

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'Desconocida';
}

async function getIpLocation(ip) {
  if (ip === 'Desconocida' || ip.startsWith('127.0.0.1') || ip.startsWith('192.168.') || ip.startsWith('10.') || ip === '::1') {
    return { city: 'Red Local / Testing', country: 'Argentina', isp: 'Local' };
  }
  try {
    const res = await fetch(`http://ip-api.com/json/${ip}?lang=es`);
    const data = await res.json();
    if (data.status === 'success') {
      return {
        city: data.city || 'Desconocida',
        region: data.regionName || '',
        country: data.country || 'Desconocido',
        isp: data.isp || 'Desconocido'
      };
    }
  } catch (error) {
    console.error('Error obteniendo ubicación de IP:', error);
  }
  return { city: 'Desconocida', country: 'Desconocido', isp: 'Desconocido' };
}

async function enviarAlertaLogin(ip, ipInfo, userAgent) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;

  const fecha = new Date().toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' });
  
  const html = `
    <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: auto; background: #09090b; color: #f4f4f5; padding: 24px; border-radius: 12px; border: 1px solid #27272a;">
      <h2 style="color: #3b82f6; margin-top: 0;">🚨 Alerta de Seguridad: Nuevo Inicio de Sesión</h2>
      <p style="color: #a1a1aa;">Se ha iniciado sesión correctamente en el panel interno de <strong style="color: #f4f4f5;">PolTech</strong>.</p>
      
      <div style="background: #18181b; padding: 16px; border-radius: 8px; margin: 20px 0; border: 1px solid #27272a;">
        <p style="margin: 8px 0;"><strong style="color: #3b82f6;">🌐 IP:</strong> ${ip}</p>
        <p style="margin: 8px 0;"><strong style="color: #3b82f6;">📍 Ubicación:</strong> ${ipInfo.city}, ${ipInfo.region} (${ipInfo.country})</p>
        <p style="margin: 8px 0;"><strong style="color: #3b82f6;">🏢 ISP:</strong> ${ipInfo.isp}</p>
        <p style="margin: 8px 0;"><strong style="color: #3b82f6;">💻 Dispositivo:</strong> <span style="font-size: 12px; color: #a1a1aa; word-break: break-all;">${userAgent}</span></p>
        <p style="margin: 8px 0;"><strong style="color: #3b82f6;">🕒 Fecha y Hora:</strong> ${fecha}</p>
      </div>

      <p style="color: #71717a; font-size: 12px; margin-top: 24px;">Si fuiste vos, podés ignorar este mensaje. Si no reconocés esta actividad, cambiá la contraseña de inmediato.</p>
    </div>
  `;

  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'PolTech Alertas <onboarding@resend.dev>',
        to: ['poltech1412@gmail.com'],
        subject: `🚨 Login en PolTech desde ${ipInfo.city}`,
        html: html,
      }),
    });
  } catch (err) {
    console.error('Error enviando alerta de login por Resend:', err);
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });

  const expectedPassword = process.env.PERSONAL_PASSWORD;
  const secretKey = process.env.PERSONAL_SECRET_KEY;
  if (!expectedPassword || !secretKey) {
    return res.status(500).json({ error: 'Faltan configurar PERSONAL_PASSWORD o PERSONAL_SECRET_KEY en el servidor.' });
  }

  const { password } = req.body || {};
  const ip = getClientIp(req);
  const userAgent = req.headers['user-agent'] || 'Desconocido';

  if (password === expectedPassword) {
    const ipInfo = await getIpLocation(ip);
    
    // Disparamos el email en background (no bloqueamos el login)
    enviarAlertaLogin(ip, ipInfo, userAgent).catch(err => console.error('Fallo alerta:', err));

    const isHttps = req.headers['x-forwarded-proto'] === 'https' || process.env.NODE_ENV === 'production';
    const secureFlag = isHttps ? '; Secure' : '';

    res.setHeader(
      'Set-Cookie',
      `poltech_session=${secretKey}; Path=/; HttpOnly${secureFlag}; SameSite=Strict; Max-Age=86400`
    );
    return res.status(200).json({ success: true });
  }
  
  return res.status(401).json({ error: 'Contraseña incorrecta' });
}