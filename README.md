# Adam Agricole Kenitra

Bilingual (EN / FR) website for **Adam Agricole Kenitra**, featuring precision irrigation supplies, certified nursery stock, seasonal Gharb plain agronomy protocols, an interactive water sizing estimator, quote request workflow, a dedicated Privacy Policy page, and full installable PWA support.

## Quick Auto-Install (Local)

Run the included installer script to install dependencies, run tests, type-check, and build the production bundle into `./dist`:

```bash
chmod +x scripts/install.sh
./scripts/install.sh
```

To preview the built site locally:

```bash
npm run preview
```

## Auto-Host on GitHub Pages

1. Push this project to a GitHub repository on the `main` branch (or sync directly from AI Studio's GitHub panel).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` automatically runs `.github/workflows/deploy.yml` to test, build, and publish the site.

## Install as an App (PWA)

This website includes a Web App Manifest, offline service worker, and compliant icons (`public/`). Once deployed over HTTPS, visitors on Android, Chrome, Edge, or iOS Safari can install it directly to their home screen using the **Install App** control in the footer.

## Privacy Policy

Accessible directly from the footer or via `#privacy`, covering Moroccan Law 09-08 (CNDP), local-only browser storage (`localStorage`), and contact rights.
