# Luxe Beauty - Website Template Setup Guide

## Overview
This is a customizable multi-page website template for beauty businesses (salons, parlours, spas, etc.). It includes contact forms, appointment booking, email notifications, animations, and SEO optimization.

## Quick Start

### 1. Environment Variables Setup
Create a `.env.local` file in the root directory with the following variables:

\`\`\`
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_OWNER=owner@yourbusiness.com
\`\`\`

#### For Gmail Users:
1. Enable 2-Factor Authentication on your Gmail account
2. Generate an "App Password" at: https://myaccount.google.com/apppasswords
3. Use this 16-character password in EMAIL_PASSWORD

#### For Other Email Providers:
Replace the email configuration with your provider's SMTP settings:
- **Outlook:** smtp.outlook.com:587
- **SendGrid:** smtp.sendgrid.net:587
- **Mailgun:** smtp.mailgun.org:587

### 2. Installation

\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

### 3. Run Development Server

\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

Open http://localhost:3000 in your browser.

## Customization Guide

### A. Business Information

#### Header/Logo
- **File:** `components/navigation.tsx`
- Find: \`Your Logo Here\`
- Replace with your business name/logo

#### Footer Information
- **File:** `components/footer.tsx`
- Update:
  - Business name
  - Address
  - Phone number
  - Email address
  - Social media links

#### Home Page Hero
- **File:** `components/home/hero-section.tsx`
- Update:
  - Hero title and description
  - Stats (happy clients, experience, services count)

### B. Color Scheme
To change the luxury rose/plum color theme:

1. Open `app/globals.css`
2. Find the \`:root\` section
3. Modify these key colors:
   \`\`\`css
   --primary: oklch(0.75 0.15 350);        /* Main color (rose) */
   --background: oklch(0.98 0.01 70);      /* Background (cream) */
   --secondary: oklch(0.15 0.02 280);      /* Accent (deep plum) */
   \`\`\`

**All pages will automatically update** because we use global CSS design tokens!

### C. Services Section
- **File:** `components/services/services-section.tsx`
- Edit the \`services\` array to add/remove/modify services
- Update icons, descriptions, and pricing

### D. Team Members
- **File:** `components/about/team-section.tsx`
- Update the \`teamMembers\` array with your staff
- Replace placeholder images with actual photos

### E. Gallery Images
- **File:** `components/gallery/gallery-section.tsx`
- Update the \`images\` array with your photos
- Change categories to match your services

### F. Portfolio/Our Works
- **File:** `components/portfolio/portfolio-section.tsx`
- Update \`works\` array with your best projects
- Add descriptions and images

### G. Business Details for SEO
- **File:** `app/robots.ts` and `public/schema.json`
- Update domain name (replace yourdomain.com)
- Update business address, phone, hours
- Update social media links

## Email Configuration

### How Email Forms Work

1. **Contact Page** (`/contact`)
   - Sends inquiry to owner
   - Sends confirmation to customer

2. **Get Started Page** (`/get-started`)
   - Collects customer information and goals
   - Sends details to owner for follow-up

3. **Book Appointment** (`/book-appointment`)
   - Collects appointment details
   - Sends booking confirmation to customer
   - Sends booking details to owner

### Testing Email Locally
1. Set up environment variables
2. Use "Ethereal Email" for testing (free Gmail-like service):
   - Create account at https://ethereal.email
   - Use credentials in .env.local
   - Check preview URLs in console

## Framer Motion Animations

Animations are already built-in:
- Hero section fade and scale animations
- Scroll-triggered animations on sections
- Smooth hover effects on cards
- Mobile menu transitions

To customize animation speed/timing:
- **File:** Individual component files
- Look for \`transition={{ duration: 0.8 }}\`
- Adjust the duration value (0.8 = 800ms)

## SEO Optimization

### Already Implemented:
✅ Metadata for all pages
✅ Open Graph tags for social sharing
✅ Twitter card tags
✅ XML sitemap (auto-generated)
✅ Robots.txt
✅ JSON-LD schema markup
✅ Mobile viewport optimization
✅ Semantic HTML

### To Complete:
1. Replace "yourdomain.com" in:
   - `app/robots.ts`
   - `public/schema.json`

2. Update business schema in `public/schema.json`:
   - Business name
   - Address
   - Phone
   - Hours
   - Social media links

3. Add OG image: Create an image and place at `public/og-image.jpg`

## Background Patterns

The site uses subtle diagonal line patterns defined in `app/globals.css`:
- CSS custom variables ensure consistency
- Automatically adapts to light/dark modes
- To change pattern: modify \`.pattern-diagonal\` in globals.css

## Deployment

### Deploy to Vercel (Recommended):
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Hosting:
Ensure your host supports:
- Node.js 18+
- Environment variables
- SMTP/email sending

## File Structure

\`\`\`
app/
├── api/                    # Email API routes
│   ├── contact/
│   ├── get-started/
│   └── book-appointment/
├── about/
├── gallery/
├── services/
├── our-works/
├── contact/
├── get-started/
├── book-appointment/
├── layout.tsx              # Main layout with metadata
├── page.tsx                # Home page
└── globals.css             # Global styles & design tokens

components/
├── navigation.tsx          # Header/Nav
├── footer.tsx              # Footer
├── home/
├── about/
├── gallery/
├── services/
├── portfolio/
├── contact/
├── get-started/
└── booking/

public/
├── schema.json             # SEO schema markup
└── (images)
\`\`\`

## Troubleshooting

### Emails not sending?
1. Check environment variables in .env.local
2. Verify email credentials are correct
3. For Gmail: Ensure App Password is used (not regular password)
4. Check console for error messages

### Images not showing?
1. Images use placeholder service
2. Replace URLs with your own images
3. Place images in \`public/\` folder and reference as \`/image-name.jpg\`

### Colors not changing?
1. Verify globals.css has been saved
2. Clear browser cache
3. Colors in CSS use oklch color space
4. Use a color converter if needed

## Need Help?

- Review component comments for customization hints
- All placeholder text is marked with \`[Edit Here]\` or similar
- Check individual component files for specific customization options

---

**Happy Customizing! 🎨✨**
