# Depilland — Website

A complete, mobile-responsive static website for **Depilland**, a sugar-paste
depilation salon in Novi Sad, Serbia. Built with plain **HTML / CSS / JS**
(no build step, no dependencies).

## 📁 Structure

```
depilland/
├── index.html        # Home — hero, benefits, services preview, about teaser
├── o-nama.html       # About — story, values, team
├── usluge.html       # Services — detailed list + pricing note
├── galerija.html     # Gallery — image placeholders
├── kontakt.html      # Contact — info, hours, map, booking form
├── css/
│   └── style.css     # All styling (warm/organic theme, responsive)
├── js/
│   └── main.js       # Mobile menu, scroll reveal, form, active nav
├── img/
│   ├── logo.svg       # Depilland wordmark
│   ├── hero.svg       # Hero illustration
│   └── placeholder.svg# "Slika uskoro" image placeholder
└── README.md
```

## 🚀 How to deploy (3 easy options)

### Option A — Netlify Drop (fastest, free)
1. Go to https://app.netlify.com/drop
2. Drag the whole `depilland/` folder onto the page.
3. You get a live URL instantly. Add a custom domain later in Site settings.

### Option B — GitHub Pages (free)
1. Create a GitHub repo and push this folder.
2. Repo **Settings → Pages → Source: main branch**, folder `/root`.
3. Site goes live at `https://<user>.github.io/<repo>/`.

### Option C — Any static host / own server
Upload the folder via FTP/cPanel/file manager to your web root
(e.g. `public_html/`). Works on any standard hosting.

> No backend or database is required. The contact form uses a `mailto:`
> fallback so it works everywhere immediately.

## ✏️ How to customize

- **Text / services / hours:** edit the relevant `.html` files.
- **Colors / fonts:** edit CSS variables at the top of `css/style.css`
  (`--caramel`, `--sand`, `--deep`, etc.).
- **Real photos:** replace the `img/placeholder.svg` references in HTML
  with your own `.jpg/.webp` images (keep similar aspect ratios).
- **Phone number:** search/replace `0641228752` across all files.
- **Map:** the embedded Google Map in `kontakt.html` already points to
  "Gajeva 14, Novi Sad".

## 🔌 Future integrations (reserved, not yet active)

Per your choices, **no live booking or payments** are wired up yet.
Ready-to-fill placeholders are included:

- **Online booking** — `index.html` has a "Online zakazivanje — uskoro"
  block. To activate, insert a widget container and script, e.g.:
  ```html
  <div id="booking-widget"></div>
  <script src="https://widget.fresha.com/v1/loader.js"></script>
  ```
- **Online payments** — `kontakt.html` has a "Online uplata — uskoro"
  block. To activate, insert e.g. Stripe / PayPal / a local RSD gateway:
  ```html
  <div id="payment-widget"></div>
  ```
- **Contact form delivery** — the form currently opens the visitor's
  mail client. For silent server-side delivery, connect it to
  [Formspree](https://formspree.io) or Netlify Forms (just add
  `netlify` attribute to the `<form>` on Netlify hosting).

## ℹ️ Notes
- Serbian (Latin) is the primary language; light English is acceptable for tourists.
- Working hours shown are from the Navidiku listing (Mon–Fri 10–20, Sat 10–15).
  Confirm exact current hours with the owner before publishing.
- No official price list was found for Depilland — prices use "Cena na upit"
  placeholders. Ask the owner for real prices to replace them.

---
Built with Arena.ai Agent Mode · Phase 3 deliverable.
