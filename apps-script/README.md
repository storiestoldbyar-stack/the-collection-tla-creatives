# Waitlist database setup (Google Sheets)

The waitlist is stored in a Google Sheet. A small Apps Script attached to that
sheet acts as the "database API" the website talks to — your Next.js server
calls it, nothing in the browser ever talks to Google directly.

## 1. Create the sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new,
   blank spreadsheet. Name it something like **"The Collection — Waitlist"**.
2. You don't need to add any columns yourself — the script creates a
   `Waitlist` tab with headers the first time it runs.

## 2. Add the script

1. In the sheet, go to **Extensions → Apps Script**.
2. Delete whatever is in `Code.gs` and paste in the contents of
   `apps-script/Code.gs` from this project.
3. Click the **save** icon (or Ctrl/Cmd+S).

The script creates and uses a tab called **`Leads`** — this now holds every
sign-up (plain waitlist, founding applicants, and the missed-founding funnel)
in one table, distinguished by a `status` column. If you previously had a
`Waitlist` tab from an earlier version of this site, it's left alone; you can
delete it once you've confirmed the new `Leads` tab is working.

## 3. Set the admin secret

This is a private key that only your website's server knows — it's what lets
the `/admin` page pull the list without exposing it to the public.

1. In the Apps Script editor, click the gear icon **Project Settings** on the
   left.
2. Scroll to **Script properties** → **Add script property**.
3. Property: `ADMIN_SECRET`. Value: any long random string (for example, run
   `openssl rand -hex 24` on your computer, or just mash the keyboard for 30+
   characters). Save it somewhere — you'll paste the same value into the
   website's environment variables as `APPS_SCRIPT_SECRET`.
4. Optional: add a second property `TOTAL_SEATS` if you ever want more or
   fewer than 12 founding seats total. Leave it unset to use 12.

## 4. Deploy as a Web App

1. Back in the Apps Script editor, click **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Settings:
   - **Execute as:** Me (your Google account)
   - **Who has access:** Anyone
4. Click **Deploy**, then **Authorize access** and approve the permissions
   (it's your own script, acting only on this one sheet).
5. Copy the **Web app URL** it gives you — it looks like
   `https://script.google.com/macros/s/XXXXXXXXXXXXXXXXXXXXXX/exec`.
   That's your `APPS_SCRIPT_URL`.

## 5. Wire it into the website

In the Next.js project's `.env.local` (copy `.env.example` to start):

```
APPS_SCRIPT_URL=<the Web app URL from step 4>
APPS_SCRIPT_SECRET=<the ADMIN_SECRET value from step 3>
```

## Updating the script later

If you ever edit `Code.gs` again, you need to **Deploy → Manage deployments →
edit (pencil) → New version → Deploy** for the change to take effect — saving
alone does not update the live Web App.

## What gets stored

Each sign-up is one row in the `Leads` tab: a `leadId`, `createdAt`, a
`status` (`waitlist`, `founding_applicant`, `founding_paid`,
`founding_approved`, `founding_declined`, or `missed_founding`), the usual
contact/discipline fields, plus `workStatement` (founding applicants only),
`interestArea` (missed-founding sign-ups only), `paidAt`, `refundFlag`,
`emailSentAt`, and `stripeSessionId`.

Duplicate emails are rejected, but only **within the same funnel** — someone
who already joined the plain waitlist can still apply for a founding seat
later with the same email, since that's a different, more committed action.

## Founding seats

- Total seats and how many are left are computed live from how many `Leads`
  rows have reached `founding_paid`, `founding_approved`, or
  `founding_declined` — a seat is "spent" as soon as it's been paid for,
  even if you later decline that applicant (declining doesn't automatically
  free the seat back up, since the refund itself happens manually in
  Stripe).
- Once you've actually refunded a declined applicant in Stripe, use the
  **seat override** buttons on `/admin` (`+1 seat` / `-1 seat`) to correct
  the count. This is stored as a `SEAT_ADJUSTMENT` script property.
- When seats hit 0, the site automatically switches every "Claim a Founding
  Seat" button to "Get First Access" (→ `/next`), and `/founding` itself
  redirects new visitors to `/next`.

## TLA Creatives inquiries (tlacreatives.com)

The coming soon page at tlacreatives.com sends inquiries with the `inquiry`
action, which adds a row to a tab named **Inquiries** (created automatically).
After pasting the updated `Code.gs`, go to **Deploy → Manage deployments →
Edit (pencil) → Version: New version → Deploy**. The web app URL stays the
same, so nothing changes in Vercel.

Each inquiry is also emailed to `INQUIRY_TO` (defaults to
hello@tlacreatives.com) with Reply-To set to the sender, and the sender gets
an automatic "a real person will reply within 2 business days" note.
