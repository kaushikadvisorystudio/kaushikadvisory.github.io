import { Resend } from 'resend';
import nodemailer from 'nodemailer';

const resend = new Resend(process.env.RESEND_API_KEY);

const INTERNAL_SENDER = 'Kaushik Advisory <onboarding@resend.dev>';
const INTERNAL_RECIPIENT = 'info.kaushikadvisorystudio@gmail.com';
const AUTO_REPLY_SUBJECT = "We've received your message";

const smtpTransporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// NOTE: Use onboarding@resend.dev for testing and delivery from Resend.
// Custom sending domains must be verified in your Resend project settings
// before sending from your own domain in production.

type RateLimitRecord = {
  count: number;
  timestamp: number;
};

// Basic in-memory rate limiter for Vercel serverless functions.
// Note: this limiter is not persistent across cold starts or separate serverless instances.
const rateLimitMap = new Map<string, RateLimitRecord>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 60 seconds
const RATE_LIMIT_MAX = 5; // 5 requests per minute per IP

function getClientIp(req: any): string {
  const forwarded = req.headers['x-forwarded-for'];
  const realIp = req.headers['x-real-ip'];

  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim();
  }

  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return String(forwarded[0]).trim();
  }

  if (typeof realIp === 'string' && realIp.trim().length > 0) {
    return realIp.trim();
  }

  return req.socket?.remoteAddress || req.connection?.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now - record.timestamp > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return false;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return true;
  }

  rateLimitMap.set(ip, { count: record.count + 1, timestamp: record.timestamp });
  return false;
}

function sanitizeInput(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

const CONTACT_RECEIVED_TEMPLATE = (data: ContactFormData & { timestamp: string }) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Client Inquiry</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0; margin-bottom: 0;">
    <h1 style="color: white; margin: 0; font-size: 24px;">🚀 New Client Inquiry</h1>
    <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">Someone reached out through your website</p>
  </div>

  <div style="border: 1px solid #e1e5e9; border-top: none; border-radius: 0 0 10px 10px; padding: 30px; background: #ffffff;">
    <div style="margin-bottom: 25px;">
      <h2 style="color: #1a202c; margin: 0 0 20px 0; font-size: 20px; border-bottom: 2px solid #667eea; padding-bottom: 10px;">Client Details</h2>

      <div style="background: #f7fafc; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
        <strong style="color: #2d3748;">Name:</strong>
        <span style="margin-left: 10px; color: #4a5568;">${data.name}</span>
      </div>

      <div style="background: #f7fafc; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
        <strong style="color: #2d3748;">Email:</strong>
        <a href="mailto:${data.email}" style="margin-left: 10px; color: #667eea; text-decoration: none;">${data.email}</a>
      </div>

      <div style="background: #f7fafc; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
        <strong style="color: #2d3748;">Received:</strong>
        <span style="margin-left: 10px; color: #4a5568;">${data.timestamp}</span>
      </div>
    </div>

    <div>
      <h3 style="color: #1a202c; margin: 25px 0 15px 0; font-size: 18px;">Message</h3>
      <div style="background: #f7fafc; padding: 20px; border-radius: 8px; border-left: 4px solid #667eea;">
        <p style="margin: 0; color: #2d3748; white-space: pre-wrap;">${data.message}</p>
      </div>
    </div>

    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e1e5e9;">
      <p style="margin: 0; font-size: 14px; color: #718096;">
        This inquiry was sent through the Kaushik Advisory contact form.
      </p>
    </div>
  </div>
</body>
</html>
`;

const AUTO_REPLY_TEMPLATE = (data: ContactFormData) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank you for reaching out</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0; margin-bottom: 0;">
    <h1 style="color: white; margin: 0; font-size: 24px;">Thank You for Reaching Out</h1>
    <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">Kaushik Advisory</p>
  </div>

  <div style="border: 1px solid #e1e5e9; border-top: none; border-radius: 0 0 10px 10px; padding: 30px; background: #ffffff;">
    <div style="margin-bottom: 25px;">
      <h2 style="color: #1a202c; margin: 0 0 20px 0; font-size: 20px;">Dear ${data.name},</h2>

      <p style="font-size: 16px; color: #4a5568; margin-bottom: 20px;">
        Thank you for your interest in Kaushik Advisory. We've received your message and appreciate you taking the time to reach out to us.
      </p>

      <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 25px 0; border-left: 4px solid #3b82f6;">
        <h3 style="color: #1e40af; margin: 0 0 10px 0; font-size: 18px;">What happens next?</h3>
        <ul style="color: #374151; margin: 0; padding-left: 20px;">
          <li>Our team will review your inquiry within 24 hours</li>
          <li>We'll prepare a personalized response based on your needs</li>
          <li>You can expect to hear back from us within 1-2 business days</li>
        </ul>
      </div>

      <p style="font-size: 16px; color: #4a5568; margin-bottom: 20px;">
        Whether you're looking for export-import consulting, machinery sourcing, or AI product integration, we're here to help transform your business operations.
      </p>

      <p style="font-size: 16px; color: #4a5568; margin-bottom: 25px;">
        If you have any urgent questions or additional information to share, feel free to reply to this email.
      </p>
    </div>

    <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
      <h4 style="color: #1a202c; margin: 0 0 10px 0; font-size: 16px;">Your Message Summary:</h4>
      <p style="margin: 0; color: #4a5568; font-style: italic;">"${data.message.length > 100 ? data.message.substring(0, 100) + '...' : data.message}"</p>
    </div>

    <div style="border-top: 1px solid #e1e5e9; padding-top: 20px;">
      <p style="margin: 0 0 10px 0; font-size: 14px; color: #718096;">
        <strong>Best regards,</strong><br>
        The Kaushik Advisory Team
      </p>

      <div style="margin-top: 20px;">
        <a href="mailto:info.kaushikadvisorystudio@gmail.com" style="color: #667eea; text-decoration: none; font-weight: 500;">info.kaushikadvisorystudio@gmail.com</a><br>
        <a href="https://kaushikadvisory.studio" style="color: #667eea; text-decoration: none; font-weight: 500;">www.kaushikadvisory.studio</a>
      </div>
    </div>
  </div>
</body>
</html>
`;

export default async function handler(req: any, res: any) {
  console.log('Contact API called with method:', req.method);

  if (req.method !== 'POST') {
    console.log('Method not allowed:', req.method);
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('Missing RESEND_API_KEY in environment. Add RESEND_API_KEY in Vercel project settings.');
    return res.status(500).json({ success: false, message: 'Internal server error', error: 'Missing RESEND_API_KEY' });
  }

  try {
    const clientIP = getClientIp(req);

    console.log('Client IP:', clientIP);

    if (isRateLimited(clientIP)) {
      console.log('Rate limited for IP:', clientIP);
      return res.status(429).json({
        success: false,
        message: 'Too many requests. Please try again later.'
      });
    }

    const { name, email, message }: ContactFormData = req.body;
    console.log('Received contact payload:', {
      name: name?.trim(),
      email: email?.trim(),
      messageLength: message?.length ?? 0,
    });

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format' });
    }

    // Sanitize inputs
    const sanitizedName = sanitizeInput(name.trim());
    const sanitizedEmail = email.trim().toLowerCase();
    const sanitizedMessage = sanitizeInput(message.trim());

    // Length validation
    if (sanitizedName.length > 100 || sanitizedMessage.length > 2000) {
      return res.status(400).json({ success: false, message: 'Input too long' });
    }

    const timestamp = new Date().toLocaleString('en-US', {
      timeZone: 'UTC',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    console.log('Sending internal notification email to:', INTERNAL_RECIPIENT);
    const internalSubject = `🚀 New Client Inquiry - ${sanitizedName}`;

    const internalResult = await resend.emails.send({
      from: INTERNAL_SENDER,
      to: INTERNAL_RECIPIENT,
      subject: internalSubject,
      html: CONTACT_RECEIVED_TEMPLATE({ name: sanitizedName, email: sanitizedEmail, message: sanitizedMessage, timestamp }),
      text: `New inquiry from ${sanitizedName} <${sanitizedEmail}>\n\nMessage:\n${sanitizedMessage}`,
      reply_to: INTERNAL_RECIPIENT,
    });

    console.log('RESEND RESPONSE internal:', JSON.stringify({
      recipient: INTERNAL_RECIPIENT,
      sender: INTERNAL_SENDER,
      subject: internalSubject,
      result: internalResult,
    }, null, 2));

    console.log('Sending auto-reply SMTP email to:', sanitizedEmail);

    // NEW AUTO-REPLY SMTP SECTION
    try {
      if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
        throw new Error('Gmail SMTP credentials are not configured');
      }

      const smtpResult = await smtpTransporter.sendMail({
        from: 'Kaushik Advisory <info.kaushikadvisorystudio@gmail.com>',
        to: sanitizedEmail,
        subject: AUTO_REPLY_SUBJECT,
        text: `Hi ${sanitizedName},\n\nThank you for reaching out to Kaushik Advisory Studio. We've received your message and our team will get back to you within 24 hours.\n\nBest regards,\nKaushik Advisory Team`,
        html: AUTO_REPLY_TEMPLATE({ name: sanitizedName, email: sanitizedEmail, message: sanitizedMessage }),
      });

      console.log('SMTP auto-reply sent:', JSON.stringify({
        recipient: sanitizedEmail,
        sender: 'Kaushik Advisory <info.kaushikadvisorystudio@gmail.com>',
        subject: AUTO_REPLY_SUBJECT,
        result: smtpResult,
      }, null, 2));
    } catch (smtpError) {
      console.error('SMTP auto-reply error:', smtpError instanceof Error ? smtpError.stack : smtpError);
    }

    console.log('Emails sent successfully');
    res.status(200).json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error instanceof Error ? error.stack : error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({ success: false, message: 'Internal server error', error: errorMessage });
  }
}