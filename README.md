# GramSeva — Rural Local Services Prototype (Working Title)

A lightweight, mobile-first web prototype connecting Indian villages with nearby local service providers across 8 essential categories: **Plumber, Electrician, Tyre Puncture, Mechanic, Painter, Cyber Cafe, Maid & Help, and Other Works**.

> **Note:** All preloaded provider names, phone numbers, and ratings in this prototype are **sample/demo data** for demonstration only. Replace them with real backend data (Firebase, Supabase, or Node.js API) before production launch.

## Features
- **Dual Interface:** Switch smoothly between **Facility Seeker (Customer)** and **Facility Provider (Worker)** modes.
- **Simulated Mobile Login (OTP):** Lightweight phone-based sign-in screen for demo walkthroughs with investors.
- **Location & Category Search:** Filter nearby workers by village/PIN code, service category, and availability status.
- **Direct Call Connection:** One-tap `Call Now` (`tel:`) action and in-app rating feedback.
- **Provider Onboarding:** Register a new worker profile (saved locally via `localStorage`), toggle Available/Busy status, and see the listing appear immediately in the Customer view.
- **English / हिंदी Toggle:** Instant UI language switching for rural accessibility.
- **Zero Build Step:** Pure HTML, CSS, and JavaScript — runs anywhere and deploys instantly on GitHub Pages.

## Project Structure
```text
gramseva-app/
├── index.html   # Main app markup
├── style.css    # Responsive mobile-first styling
├── app.js       # Dual-interface state, filters, ratings & localStorage logic
├── README.md    # Documentation & GitHub Pages guide
└── .gitignore
```

## Run Locally
Just open `index.html` in any modern browser, or run a simple local server:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## Upload to GitHub & Host Free on GitHub Pages
1. Create a new repository on [GitHub](https://github.com/new) (e.g., `gramseva-rural-services`).
2. Upload `index.html`, `style.css`, `app.js`, `README.md`, and `.gitignore` — or push via Git:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: GramSeva dual-interface prototype"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/gramseva-rural-services.git
   git push -u origin main
   ```
3. Go to **Settings → Pages** in your GitHub repository.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Your live demo URL (`https://YOUR_USERNAME.github.io/gramseva-rural-services/`) will be ready in a minute!

## Next Steps for Production
- Replace demo OTP with Firebase Auth or SMS OTP provider.
- Store listings, ratings, and verification badges in Firebase Firestore / Supabase / PostgreSQL.
- Wrap as an Android app (TWA / Capacitor / React Native) for Play Store distribution.
