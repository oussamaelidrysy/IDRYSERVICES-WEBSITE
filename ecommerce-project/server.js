import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const rawCorsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:4173';
const corsOrigin = rawCorsOrigin === '*'
  ? '*'
  : rawCorsOrigin.split(',').map((origin) => origin.trim()).filter(Boolean);

app.use(cors({ origin: corsOrigin }));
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
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        error: 'Please fill all required fields',
      });
    }

    const recipient = process.env.CONTACT_TO || process.env.EMAIL_USER;

    if (!transporter) {
      console.log('Email service is not configured. Message payload:');
      console.log({ name, email, phone, subject, message });

      return res.status(200).json({
        success: true,
        message: 'Message received. Configure EMAIL_USER and EMAIL_PASS in .env to send real emails.',
      });
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: recipient,
      subject: `New contact message: ${subject}`,
      html: `
        <h2>New contact message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${String(message).replace(/\n/g, '<br>')}</p>
      `,
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Confirmation - We received your message',
      html: `
        <h2>Thank you for contacting us</h2>
        <p>Hello ${name},</p>
        <p>We have received your message and will get back to you soon.</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${String(message).replace(/\n/g, '<br>')}</p>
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

app.listen(PORT, () => {
  console.log(`Backend started on http://localhost:${PORT}`);
});