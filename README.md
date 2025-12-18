
# Rzhn-website

A clean, modern portfolio for **Razhan Ghasemi** with:
- Black/white/grey theme + **gold accents**
- **Dark/Light** mode
- **EN/NL language toggle**
- **Services & Pricing** (incl. *levering binnen 3 dagen*)
- **Order page** with email sending (EmailJS) + fallbacks
- **Success page** with confetti
- **3D tilt**, parallax, smooth scroll, reveal animations

## Structure
```
Rzhn-website/
├── index.html
├── order.html
├── success.html
├── styles.css
├── script.js
├── assets/
│   ├── logo.svg
│   └── images/
│       ├── hero-banner.png
│       ├── project-1.png
│       └── project-2.png
└── videos/
    └── sample.mp4 (placeholder)
```

## Run locally
- Double‑click `index.html`.

## Deploy to GitHub Pages
1. Upload **everything including folders** to your repo root.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Wait ±1–2 minutes → `https://<username>.github.io/`.

## Email setup (3 options)
1) **EmailJS (recommended)**
- Create account at emailjs.com → get **PUBLIC KEY**, **SERVICE ID**, **TEMPLATE ID**.
- Open `order.html` and replace the three placeholders.
- Works fully on GitHub Pages (no server).

2) **Formspree (fallback)**
- Create a form endpoint (e.g., `https://formspree.io/f/xxxxxx`).
- Put it in `order.html` → `FORMSPREE_ENDPOINT`.

3) **Mailto (automatic fallback)**
- If neither is configured, the form opens your mail client to send an email to `ghasemirazhan@gmail.com` and still shows the success page.

## Customize
- Texts & prices live in `script.js` (EN + NL dictionaries).
- Images: replace files in `assets/images/`.
- Default language: in `script.js`, change `localStorage.getItem('lang') || 'nl'` to `'en'`.
