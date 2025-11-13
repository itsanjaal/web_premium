# Nodemailer Environment Variables Setup Guide

## Overview
This guide explains how to set up email functionality for contact forms, get-started inquiries, and appointment bookings using Nodemailer.

## Quick Setup Options

### Option 1: Gmail (Recommended for Small Businesses)

#### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account: https://myaccount.google.com
2. Select "Security" from the left menu
3. Enable "2-Step Verification" if not already enabled

#### Step 2: Create App Password
1. In Google Account Security settings, search for "App passwords"
2. Select "Mail" and "Windows Computer" (or your device)
3. Google will generate a 16-character password
4. Copy this password (you'll use it as EMAIL_PASSWORD)

#### Step 3: Add Environment Variables
Create a `.env.local` file in your project root and add:

\`\`\`env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password-from-google
EMAIL_FROM=your-email@gmail.com
EMAIL_OWNER=owner@yourbusiness.com
\`\`\`

**Note:** EMAIL_USER and EMAIL_FROM should be the same Gmail address.

---

### Option 2: Outlook/Hotmail

\`\`\`env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-outlook-password
EMAIL_FROM=your-email@outlook.com
EMAIL_OWNER=owner@yourbusiness.com
\`\`\`

---

### Option 3: SendGrid (Best for Production)

#### Setup:
1. Create a free account at https://sendgrid.com
2. Get your API key from Settings → API Keys
3. Create an API key with Mail Send permission

\`\`\`env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=apikey
EMAIL_PASSWORD=SG.your-sendgrid-api-key
EMAIL_FROM=noreply@yourbusiness.com
EMAIL_OWNER=owner@yourbusiness.com
\`\`\`

---

### Option 4: Custom SMTP Server (Bluehost, GoDaddy, etc.)

\`\`\`env
EMAIL_HOST=smtp.your-hosting-provider.com
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=your-email@yourbusiness.com
EMAIL_PASSWORD=your-email-password
EMAIL_FROM=your-email@yourbusiness.com
EMAIL_OWNER=owner@yourbusiness.com
\`\`\`

**Note:** Check your hosting provider's documentation for the exact SMTP settings.

---

## Environment Variables Explained

| Variable | Description | Example |
|----------|-------------|---------|
| `EMAIL_HOST` | SMTP server address | smtp.gmail.com |
| `EMAIL_PORT` | SMTP port (usually 587 for TLS or 465 for SSL) | 587 |
| `EMAIL_SECURE` | Use SSL encryption (true for 465, false for 587) | false |
| `EMAIL_USER` | Email account username | your-email@gmail.com |
| `EMAIL_PASSWORD` | Email password or app password | your-password |
| `EMAIL_FROM` | Sender email address | noreply@business.com |
| `EMAIL_OWNER` | Business owner's email (receives submissions) | owner@business.com |

---

## Where to Add These Variables

### For Local Development:
1. Create a `.env.local` file in the root of your project
2. Add all the environment variables above
3. **Never commit this file to GitHub** (it's in .gitignore)

### For Vercel Deployment:
1. Go to your Vercel dashboard
2. Select your project
3. Go to Settings → Environment Variables
4. Add each variable with its value
5. Select which environments to apply to (Production, Preview, Development)
6. Redeploy your project

---

## Testing Email Functionality

### Option 1: Use the Contact Form
1. Navigate to http://localhost:3000/contact
2. Fill out the form and submit
3. Check your EMAIL_OWNER inbox for the submission
4. Check your email inbox for the confirmation email

### Option 2: Test via API (using curl or Postman)

\`\`\`bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "123-456-7890",
    "subject": "Test Email",
    "message": "This is a test message"
  }'
\`\`\`

---

## Troubleshooting

### Error: "Invalid login - 535 5.7.8 Username and password not accepted"
- **Gmail:** Make sure you're using an App Password, not your regular password
- **Other:** Verify EMAIL_USER and EMAIL_PASSWORD are correct

### Error: "Connect ECONNREFUSED"
- Check EMAIL_HOST is correct for your email provider
- Verify EMAIL_PORT matches your provider's SMTP port
- Ensure EMAIL_SECURE matches your provider's requirements

### Error: "Failed to send email" or "413 Request entity too large"
- The message is too long, reduce attachment size or content length
- Try sending a simpler test email

### Email Sent But Not Received
- Check spam/junk folder
- Verify EMAIL_OWNER address is correct
- Gmail users: Allow "Less secure apps" or use App Password
- Check email provider's sending limits

---

## For Vercel Deployment

After adding environment variables to Vercel:

1. Make sure `.env.local` is in `.gitignore` (it should be by default)
2. Redeploy your project from Vercel dashboard
3. Test the forms again on your deployed site

---

## Email Templates

The following forms use these environment variables:

1. **Contact Form** (`/contact`) → `/api/contact`
2. **Get Started Form** (`/get-started`) → `/api/get-started`
3. **Book Appointment** (`/book-appointment`) → `/api/book-appointment`

Each sends:
- Email to business owner with submission details
- Confirmation email to the customer

---

## Security Best Practices

✓ Use App Passwords or API Keys (not your main password)
✓ Never commit `.env.local` to Git
✓ Rotate API keys regularly
✓ Use dedicated email addresses for sending (noreply@ addresses)
✓ Enable 2FA on your email account

---

## Next Steps

1. Choose your email provider (Gmail recommended for small businesses)
2. Add the environment variables to `.env.local`
3. Test the contact form
4. Once working locally, add variables to Vercel
5. Redeploy and test on production

Have questions? Check your email provider's SMTP documentation or contact support.
