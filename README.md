# Ella Chuku website

Next.js 15 (App Router) + TypeScript. Palette: Lagos Terracotta. Fonts: Cormorant Garamond + Jost.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Structure
- `app/` pages: Home, About, Expertise, Speaking, Media, Books (+ `books/[slug]`), Contact, `api/enquiry`
- `components/` Header (sticky, mobile menu), Footer, EnquiryForm, shared Banner/Cta/Empty
- `lib/content.ts` **all editable content**: add engagements, media features, articles, products, contact details and socials here. Pages update automatically.
- `public/` photos, logos, speaker kit PDF

## To finish before launch
1. Add portrait, bio, career timeline, org logos/descriptions (About, Home) once Ella approves them.
2. Wire `app/api/enquiry/route.ts` to an email provider (Resend, etc.) using `.env.example`.
3. Store: add products in `lib/content.ts`; choose a payment provider (Stripe, Paystack or Shopify) for cart, checkout and digital delivery.
4. Optional: move `lib/content.ts` into a CMS (Sanity, Payload) so Ella's team edits without code.
5. Test every button, form, download and external link. Do not publish invented media, engagements or milestones.
