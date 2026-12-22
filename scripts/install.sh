#!/usr/bin/env bash
set -euo pipefail

echo "=== Adam Agricole Kenitra — Automated Installer & Build ==="

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js (v20+) is required. Download it from https://nodejs.org/"
  exit 1
fi

echo "1/4 Installing dependencies..."
if [ -f "package-lock.json" ]; then
  npm ci
else
  npm install
fi

echo "2/4 Running agricultural logic tests..."
npx --yes tsx --test src/utils/agriculture.test.ts

echo "3/4 Type-checking TypeScript..."
npm run lint

echo "4/4 Building production site into ./dist..."
npm run build

echo ""
echo "Done. The built website (with PWA manifest and offline service worker) is in ./dist"
echo "To preview locally: npm run preview"
echo "To host on GitHub Pages: push this folder to a GitHub repo's 'main' branch and enable Settings -> Pages -> Source: GitHub Actions."
