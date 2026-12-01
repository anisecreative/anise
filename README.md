# ANISE — anise.in marketing site

React + TypeScript + Vite + Tailwind + Framer Motion + Lucide.
Native scrolling only (no scroll snapping or hijacking). Reduced-motion respected.

## Run
    npm install
    npm run dev        # local
    npm run build      # outputs dist/

## Configure (copy .env.example to .env)
- VITE_WHATSAPP: country code + number, digits only. Without it the form button changes to "Send my details".
- VITE_FORM_ENDPOINT: your Worker / Edge Function that validates and SAVES the enquiry.
  The form saves first, then opens WhatsApp, so no enquiry is lost. No secret keys belong in this frontend.
- VITE_INSTAGRAM, VITE_EMAIL.

## Important before deploying
This site is only the public marketing page. anise.in/admin (the owner portal) lives in a different codebase.
Do not replace the portal's repo or Worker with this build. Deploy it as a branch or separate project first,
check that /admin still works, then switch.

## Where things are
- src/sections.tsx: Hero, Marquee, About, Services, HowItWorks (stacking cards), Contact, Footer, FloatCta
- src/ui.tsx: FadeIn, Magnet, AnimatedText, ContactButton, GhostButton
- public/: logos recoloured from your original files (light for dark backgrounds, orange favicon)

All sample doctor details (Dr. Meera Sample, 12K, dashboard rows) are from your original page and labelled illustrative.
