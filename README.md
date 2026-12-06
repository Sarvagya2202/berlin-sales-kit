# Berlin Sales Kit

The Berlin Machineries sales app for iPad, phone and laptop — for **every customer meeting**, office demo, call and exhibition. Live at <https://sarvagya2202.github.io/berlin-sales-kit/>.

## What it does

| Area | What the salesperson gets |
|---|---|
| **Showcase** | Machines, 14 catalogues, industries, machine finder, calculators, answers, Expo showcase loop |
| **Sales desk** | Follow-ups due, hot leads, quotations this month, won value, pipeline (Draft · Sent · Negotiation · Won · Lost) |
| **Meetings** | Tap *Meeting* → the kit notes every machine and catalogue shown → *End* → interests, notes, lead stage and follow-up date are filled in → send catalogues, quotation or thank-you in one tap |
| **Customers** | Visiting-card scan (offline OCR), discussion-sheet photos, follow-up dates, activity log, Bitrix24 sync — for exhibitions, customer visits, office meetings, video and phone calls |
| **Quotations** | Pick line → series → model; price from the price book; item discounts, special discount, freight; GST worked out automatically (CGST + SGST inside Maharashtra, IGST outside); amount in words; terms; revisions; branded A4 PDF with machine photos, technical highlights and catalogue pages as annexure |
| **WhatsApp** | Catalogues and quotations go as **real PDF files**, with formal pre-written messages. Step 1 opens the customer’s chat with the message typed in; step 2 attaches the PDFs through the share sheet |
| **Looks** | Three themes, chosen per salesperson from the profile menu or Settings → This device: **Classic**, **Carbon** (dark cockpit, carbon weave, racing-red glow) and **Showroom** (studio white, glass panels, machines on a lit turntable with floating spec tiles). The Sales desk shows a monthly-target gauge |
| **Team** | Several salespeople on one kit: profile picker, optional personal PIN, admin role, per-person quotation numbers (`BM/Q/26-27/RP/0001`) and Bitrix24 assignment |

## First-time setup (admin, once)

1. Open the kit, enter the team PIN, and create your profile — the first person becomes **admin**.
2. **Settings → Team**: add each salesperson (name, designation, mobile, e-mail, code, Bitrix24 user ID, optional 4-digit PIN).
3. **Settings → Quotation**: company address, GSTIN, number prefix, validity, bank details, and the standard terms — please have accounts check the terms.
4. **Settings → Price book**: basic price per model, before GST, plus accessories and services.
5. **Settings → Messages**: adjust the formal WhatsApp texts if needed.
6. **Settings → Team → Share setup file** and open it on every other iPad and phone (**Import setup file**).

On a shared iPad, tick *Shared device* in **Settings → This device** so the kit asks who is using it after every unlock.

## Privacy

This repository is public on GitHub Pages. **Prices, customers, quotations, bank details and the Bitrix24 webhook are never in these files** — they live only on each device and in the setup file you share privately. Do not add prices to `data.js`.

## Files

- `index.html`, `app.js`, `app.css`, `data.js` (product content, model lists, HSN codes, default terms and messages), `search.js` (catalogue text index)
- `lib/jspdf.umd.min.js` (jsPDF 2.5.2, MIT) and `lib/pdf-fonts.js` (Inter and Archivo subsets, SIL OFL) — quotation PDFs
- `pages/`, `pdf/`, `img/`, `fonts/`, `ocr/` — catalogue pages, PDFs, images, fonts, card reader
- `sw.js` — offline cache. Change `V` when files change so devices pick up the new version.

Upload changed files as a `.zip` to the repository root; the GitHub Action unpacks it and publishes the site.
