# Shieldguard Merchant Admin Center Angular

Angular 21 implementation of the Shieldguard merchant admin center. The app is being migrated from a legacy static dashboard into routed Angular pages with Angular-managed UI state for navigation, overlays, and page interactions.

## Available scripts

```bash
npm install
npm run start
npm run build
npm run test
npm run format:check
```

## Repo notes

- `src/` contains the Angular application.
- `public/favicon.ico` is the only runtime asset currently required from `public/`.
- legacy source snapshots and migration-only artifacts are intentionally excluded from git.

## Verification

The repo is expected to pass:

```bash
npm run build
npm run test
npm run format:check
```
