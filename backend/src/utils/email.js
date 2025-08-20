const nodemailer = require('nodemailer');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  if (!process.env.EMAIL_HOST) {
    return null;
  }
  transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT || 587),
    secure: process.env.EMAIL_SECURE === 'true',
    auth: process.env.EMAIL_USER && process.env.EMAIL_PASS ? { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS } : undefined,
  });
  return transporter;
}

async function sendEmail({ to, subject, text, html }) {
  const tx = getTransporter();
  if (!tx) {
    if (process.env.NODE_ENV !== 'production') {
      console.log('Email (mock):', { to, subject, text, html });
      return { mocked: true };
    }
    throw new Error('Email transport not configured');
  }
  return tx.sendMail({ from: process.env.EMAIL_FROM || 'noreply@example.com', to, subject, text, html });
}

module.exports = { sendEmail };

