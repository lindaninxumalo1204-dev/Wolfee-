# 🐺 Wolfee — Luxury E-Commerce Platform

An AI-powered vertical commerce platform by Lindani Nxumalo, built with Next.js, Stripe, and Tailwind CSS.

## Features

✨ **AI Studio** - Generate product descriptions and images
📱 **Built-in POS** - Sell in-person with integrated point-of-sale
👕 **Print on Demand** - Zero-inventory custom products
🎨 **Brand Maker** - AI-generated brand identity and themes
🚚 **AI Dropshipping** - Auto-import and AI-powered pricing
📢 **AI Marketing** - Automated ads, emails, and social media posts
🌐 **Custom Domains** - Branded domains and store gateways
💎 **Luxury Themes** - Premium design templates

## Tech Stack

- **Framework**: Next.js 14.2.5
- **Language**: TypeScript
- **Styling**: Tailwind CSS + PostCSS
- **Payment**: Stripe
- **UI Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.local.example .env.local

# Update .env.local with your Stripe keys and configuration
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Production Build

```bash
npm run build
npm run start
```

## Environment Variables

Create a `.env.local` file:

```env
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_BASIC_PRICE_ID=price_xxx
STRIPE_PEOPLE_PRICE_ID=price_xxx
STRIPE_PREMIUM_PRICE_ID=price_xxx
NEXT_PUBLIC_URL=http://localhost:3000
```

## Pricing Plans

- **Starter**: Free - 10 products, basic themes
- **Basic**: $29/mo - 100 products, premium themes
- **People**: $79/mo - Unlimited products, AI generation
- **Premium**: $199/mo - Everything unlimited + priority support

## API Routes

### AI Generation

`POST /api/ai/generate`

```json
{
  "type": "description",
  "prompt": "Luxury gold watch with diamond dial"
}
```

### Subscriptions

`POST /api/subscriptions/create`

```json
{
  "plan": "people",
  "email": "user@example.com"
}
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Dashboard/homepage
│   ├── globals.css      # Global styles
│   └── api/
│       ├── ai/generate/ # AI content generation
│       └── subscriptions/ # Stripe integration
├── components/          # React components (future)
└── lib/                 # Utilities (future)
```

## Development Notes

- The AI endpoints currently return mock data. Integrate real AI APIs (OpenAI, Replicate) for production.
- Stripe integration is mocked. Implement real Stripe checkout flow for payments.
- Add database integration for storing products, orders, and user data.

## License

MIT - Built by Lindani Nxumalo
