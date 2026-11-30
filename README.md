# The Collection by TLA Creatives

Built with Next.js (App Router). Mobile-first, Cinzel + EB Garamond,
espresso/gold on white/cream.

## Pages

- `/` — the info page (hero, benefits, founding offer, FAQ, etc.)
- `/waitlist` — the plain waitlist sign-up
- `/founding` — the founding-seat application + $50 Stripe checkout (redirects
  to `/next` once all 12 seats are taken)
- `/founding/confirmed` — the post-payment confirmation page Stripe redirects to
- `/next` — the lead funnel for people who missed the founding seats
- `/bright-winter` — a placeholder page for the Bright Winter competition
- `/admin` — password-gated table of every lead, with seat controls, status
  counts, filters, approve/decline, and CSV export
- `/admin/login` — the admin password screen

## One-time setup

### 1. The leads database (Google Sheets)

Follow **`apps-script/README.md`** first — it walks through creating the
Google Sheet and the Apps Script "backend" the site talks to, and gives you
two values: `APPS_SCRIPT_URL` and `APPS_SCRIPT_SECRET`.

### 2. Stripe (the $50 founding seat hold)

1. Create a [Stripe](https://dashboard.stripe.com) account if you don't have
   one. Start in **test mode** to try the flow before going live.
2. Go to **Developers → API keys** and copy the **Secret key** →
   `STRIPE_SECRET_KEY`.
3. Go to **Developers → Webhooks → Add endpoint**:
   - Endpoint URL: `https://<your-deployed-domain>/api/stripe/webhook`
   - Events to send: `checkout.session.completed` and
     `checkout.session.async_payment_succeeded`
   - Copy the **Signing secret** → `STRIPE_WEBHOOK_SECRET`.
4. For local testing before you've deployed anywhere, use the
   [Stripe CLI](https://stripe.com/docs/stripe-cli) to forward events to your
   machine: `stripe listen --forward-to localhost:3000/api/stripe/webhook`
   (it prints a temporary webhook secret to use locally).
5. When you're ready to charge real cards, switch to your live API keys and
   create a live-mode webhook endpoint too (test and live keys/webhooks are
   separate in Stripe).

The $50 is the only charge this site makes. The remaining $450 (due January 1,
or a monthly plan) is arranged by you directly once you approve someone — it
isn't automated here.

### 3. Resend (transactional email)

1. Create a [Resend](https://resend.com) account.
2. Verify the sending domain (e.g. `tlacreatives.com`) under **Domains** —
   this means adding some DNS records wherever that domain is managed.
3. Go to **API Keys** and create one → `RESEND_API_KEY`.
4. Set `EMAIL_FROM` to an address on that verified domain, e.g.
   `hello@tlacreatives.com`.

Two emails are sent automatically: "Your founding seat is held" (once Stripe
confirms the $50 payment) and "You're on the list" (when someone signs up at
`/next` after missing the founding seats).

### 4. Environment variables

Copy the example file:

```bash
cp .env.example .env.local
```

Then fill in `.env.local` — see the comments in that file for where each
value comes from. `SESSION_SECRET` and `ADMIN_PASSWORD` you choose yourself;
generate a random string for the former with:

```bash
openssl rand -hex 32
```

### 5. Install and run locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Deploying

This is a standard Next.js app, so it deploys cleanly to **Vercel** (or
Netlify, or any Node host):

1. Push this project to a GitHub repository.
2. On [vercel.com](https://vercel.com), "Add New Project" → import that repo.
3. In the project's **Settings → Environment Variables**, add every variable
   from `.env.local`, including `NEXT_PUBLIC_SITE_URL` set to your real
   deployed URL (e.g. `https://thecollection.tlacreatives.com`) — this feeds
   Stripe's redirect URLs and the links inside emails.
4. Deploy, then come back to Stripe and point your webhook endpoint at the
   real deployed URL (step 2 above used a placeholder).

## How the founding offer works

- **Seats**: there are 12. A seat only counts as "taken" once its $50 payment
  is confirmed (`founding_paid`, `founding_approved`, or `founding_declined`
  status) — see `apps-script/README.md` for exactly how seats-left is
  computed and how the manual seat override works.
- **Lead statuses**: every sign-up lives in one `Leads` table with a status —
  `waitlist`, `founding_applicant` (applied, not yet paid), `founding_paid`,
  `founding_approved`, `founding_declined`, or `missed_founding`.
- **Approving/declining**: on `/admin`, a `founding_paid` row gets Approve /
  Decline buttons. Declining flags the row for a refund — actually issue the
  refund in Stripe yourself, then use the `+1 Seat` button on `/admin` to free
  that seat back up.
- **Sold out**: once seats hit 0, every "Claim a Founding Seat" button
  site-wide automatically switches to "Get First Access" (→ `/next`), and
  anyone who reaches `/founding` directly is redirected to `/next`.

## Notes

- All photos on the site are placeholder boxes labeled "Photo coming soon" —
  swap them for real images in `app/page.js` whenever you have them.
- The admin session cookie lasts 12 hours; use the **Log Out** button on
  `/admin` to end it early.
- The `/api/admin/*` routes and `/admin` page are both protected by
  `proxy.js` (Next's middleware convention) — there's no way to reach lead
  data without the admin password.
- The `/api/stripe/webhook` route is intentionally left unauthenticated (by
  password) — Stripe calls it directly, and it verifies the request using
  `STRIPE_WEBHOOK_SECRET` instead.
