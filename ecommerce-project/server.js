import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';
import process from 'process';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5001;
// ADD THIS
app.use(cors({
  origin: process.env.CORS_ORIGIN 
    ? process.env.CORS_ORIGIN.split(',').map(s => s.trim()) 
    : ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

const escapeHtml = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

app.use(express.json());

const hasEmailConfig = Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);

const transporter = hasEmailConfig
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  : null;

if (!hasEmailConfig) {
  console.warn('Email credentials are missing. Set EMAIL_USER and EMAIL_PASS in .env to enable real email sending.');
}

app.get('/api/test', (req, res) => {
  res.json({ success: true, message: 'Backend is running successfully' });
});

app.post('/api/send-email', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body || {};
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim();
    const cleanPhone = String(phone || '').trim();
    const cleanSubject = String(subject || '').trim();
    const cleanMessage = String(message || '').trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
      return res.status(400).json({
        success: false,
        error: 'Please fill all required fields',
      });
    }

    const recipient = process.env.CONTACT_TO || process.env.EMAIL_USER;

    if (!recipient) {
      return res.status(500).json({
        success: false,
        error: 'Email recipient is not configured',
      });
    }

    if (!transporter) {
      console.log('Email service is not configured. Message payload:');
      console.log({
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage,
      });

      return res.status(200).json({
        success: true,
        message: 'Message received. Configure EMAIL_USER and EMAIL_PASS in .env to send real emails.',
      });
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: recipient,
      subject: `New contact message: ${cleanSubject}`,
      html: `
        <h2>New contact message</h2>
        <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
        <p><strong>Phone:</strong> ${cleanPhone ? escapeHtml(cleanPhone) : 'Not provided'}</p>
        <p><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(cleanMessage).replace(/\n/g, '<br>')}</p>
      `,
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: cleanEmail,
      subject: 'Confirmation - We received your message',
      html: `
        <h2>Thank you for contacting us</h2>
        <p>Hello ${escapeHtml(cleanName)},</p>
        <p>We have received your message and will get back to you soon.</p>
        <p><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(cleanMessage).replace(/\n/g, '<br>')}</p>
      `,
    });

    res.status(200).json({
      success: true,
      message: 'Your message was sent successfully',
    });
  } catch (error) {
    console.error('Email sending error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send your message',
    });
  }
});

// Replace your app.listen block at the bottom of server.js with this:
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;