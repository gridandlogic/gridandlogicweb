// Vercel serverless function: POST /api/contact
// Sends the contact form to your inbox through Hostinger SMTP.
// Required environment variables (set them in Vercel, never in code):
//   SMTP_USER  = info@gridandlogic.com
//   SMTP_PASS  = the password of that mailbox
// Optional:
//   SMTP_HOST  = smtp.hostinger.com (default)
//   SMTP_PORT  = 465 (default)
//   CONTACT_TO = where enquiries are delivered (defaults to SMTP_USER)

const nodemailer = require('nodemailer');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function oneLine(value, max) {
  return String(value == null ? '' : value).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
}

function multiLine(value, max) {
  return String(value == null ? '' : value).replace(/\r\n/g, '\n').trim().slice(0, max);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }
  body = body || {};

  // Honeypot: real visitors never fill this in.
  if (oneLine(body.company, 200)) {
    return res.status(200).json({ ok: true });
  }

  const name = oneLine(body.name, 120).replace(/[<>"]/g, '');
  const email = oneLine(body.email, 200);
  const project = multiLine(body.project, 4000);

  if (!name || !EMAIL_RE.test(email) || project.length < 10) {
    return res.status(400).json({ ok: false, error: 'Please complete name, email and project.' });
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    console.error('Contact form: SMTP_USER or SMTP_PASS is not set.');
    return res.status(500).json({ ok: false, error: 'Email is not configured.' });
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.hostinger.com',
    port,
    secure: port === 465,
    auth: { user, pass }
  });

  const text = 'New project enquiry from the Grid & Logic website\n\n' +
    'Name: ' + name + '\n' +
    'Email: ' + email + '\n\n' +
    project + '\n';

  const html = '<p><strong>New project enquiry from the Grid &amp; Logic website</strong></p>' +
    '<p><strong>Name:</strong> ' + escapeHtml(name) + '<br>' +
    '<strong>Email:</strong> ' + escapeHtml(email) + '</p>' +
    '<p style="white-space:pre-wrap">' + escapeHtml(project) + '</p>';

  try {
    await transporter.sendMail({
      from: '"Grid & Logic website" <' + user + '>',
      to: process.env.CONTACT_TO || user,
      replyTo: '"' + name + '" <' + email + '>',
      subject: 'New project enquiry from ' + name,
      text,
      html
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact form send failed:', err && err.message);
    return res.status(502).json({ ok: false, error: 'Could not send right now.' });
  }
};
