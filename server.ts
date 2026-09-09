import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { Resend } from 'resend';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production' || path.basename(process.argv[1] || '') === 'server.cjs';

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function startServer() {
  const app = express();
  const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
  const emailFrom = process.env.EMAIL_FROM || '';
  const adminEmail = process.env.ADMIN_EMAIL || '';

  app.disable('x-powered-by');
  app.use(helmet({
    contentSecurityPolicy: isProduction ? undefined : false,
    crossOriginEmbedderPolicy: false,
  }));
  app.use(express.json({ limit: '32kb' }));

  const contactLimiter = rateLimit({
    windowMs: 60_000,
    max: 4,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Demasiadas solicitudes. Intenta nuevamente en un momento.' },
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'solidbit-landing',
      commitSha: process.env.RAILWAY_GIT_COMMIT_SHA || process.env.GIT_COMMIT_SHA || null,
      branch: process.env.RAILWAY_GIT_BRANCH || null,
      deploymentId: process.env.RAILWAY_DEPLOYMENT_ID || null,
    });
  });

  app.post('/api/contact', contactLimiter, async (req, res) => {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim();
    const company = String(req.body?.company || '').trim();
    const message = String(req.body?.message || '').trim();

    if (!name || name.length > 120 || !isValidEmail(email) || email.length > 180 || company.length > 160 || message.length < 20 || message.length > 4000) {
      return res.status(400).json({ error: 'Revisa los datos de la solicitud e intenta nuevamente.' });
    }

    if (!resend || !emailFrom || !adminEmail) {
      console.warn('[contact] Email channel is not configured.');
      return res.status(503).json({ error: 'El canal de contacto todavía no está configurado en este entorno.' });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company || 'No indicada');
    const safeMessage = escapeHtml(message).replaceAll('\n', '<br />');

    try {
      const { error } = await resend.emails.send({
        from: emailFrom,
        to: adminEmail,
        replyTo: email,
        subject: `Nueva necesidad — ${name}${company ? ` / ${company}` : ''}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:680px;margin:auto;color:#111">
            <h1 style="font-size:22px">Nueva solicitud desde solidbit</h1>
            <p><strong>Nombre:</strong> ${safeName}</p>
            <p><strong>Correo:</strong> ${safeEmail}</p>
            <p><strong>Empresa:</strong> ${safeCompany}</p>
            <hr style="border:0;border-top:1px solid #ddd;margin:24px 0" />
            <p style="line-height:1.6">${safeMessage}</p>
          </div>
        `,
      });

      if (error) {
        console.error('[contact] Resend error:', error);
        return res.status(502).json({ error: 'No fue posible entregar la solicitud en este momento.' });
      }

      return res.status(202).json({ ok: true });
    } catch (error) {
      console.error('[contact] Unexpected error:', error);
      return res.status(500).json({ error: 'Ocurrió un error inesperado al procesar la solicitud.' });
    }
  });

  if (isProduction) {
    const staticDir = path.resolve(process.cwd(), 'dist/client');
    app.use(express.static(staticDir, { index: false, maxAge: '1h' }));
    app.get('*', (_req, res) => res.sendFile(path.join(staticDir, 'index.html')));
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: 'spa' });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SolidBit landing running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start SolidBit landing:', error);
  process.exit(1);
});
