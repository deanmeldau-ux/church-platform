# The Church — Online Platform

Premium dark-mode church platform. Next.js 14, Tailwind, Supabase auth, Payfast donations.

## Quick start

```bash
cp .env.local.example .env.local
# Fill in your Supabase and Payfast keys
npm install
npm run dev
```

Open http://localhost:3000

## Pages

| Route | Page |
|---|---|
| `/` | Home / landing |
| `/sermons` | Sermon archive |
| `/live` | Live stream |
| `/donate` | Optional tithe/give |
| `/prayer` | Prayer request form |
| `/about` | About & leadership |
| `/contact` | Contact form |
| `/members` | Member portal hub |
| `/register` | Free registration |
| `/login` | Log in |
| `/privacy` | POPIA privacy policy |

## Setup steps

### 1. Supabase
1. Create a project at supabase.com
2. Run `supabase/schema.sql` in the SQL editor
3. Copy your URL and anon key → `.env.local`

### 2. Payfast
- Test mode: use merchant_id `10000100`, key `46f0cd694581a`
- Live mode: use your real merchant ID from payfast.co.za
- Set `NEXT_PUBLIC_PAYFAST_SANDBOX=false` for live
- ITN webhook URL: `https://yourdomain.com/api/payfast-itn`

### 3. Email (prayer + contact forms)
Uncomment the Brevo block in `src/app/api/prayer/route.ts` and add:
```
BREVO_API_KEY=your-key
```
Or swap for Resend, Nodemailer, etc.

### 4. Live streaming
Replace the placeholder in `/live` with your YouTube Live embed:
```html
<iframe src="https://www.youtube.com/embed/live_stream?channel=YOUR_CHANNEL_ID" />
```

### 5. Deploy to Vercel
```bash
vercel deploy
```
Set all env vars in the Vercel dashboard.

## Customise

- Church name: `NEXT_PUBLIC_CHURCH_NAME` in `.env.local`
- Colours: `tailwind.config.ts` — change `gold: "#c9a84c"` to your brand accent
- Leadership photos: `src/app/about/page.tsx`
- Service times: `src/app/page.tsx` and `src/app/live/page.tsx`
- Pastor email: `NEXT_PUBLIC_PASTOR_EMAIL`

## POPIA compliance

- Privacy policy is at `/privacy` — update the contact email and address
- Prayer requests are stored with minimal data; anonymous option available
- No card data is stored — Payfast handles all payment data

## Crisis support

SADAG number (0800 456 789) and Suicide Crisis Line (0800 567 567) are displayed in the footer on every page and at the bottom of the prayer request form. These cannot be removed.
