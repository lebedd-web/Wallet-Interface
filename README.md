# Wallet Interface

Official website: [https://peiko.space/](https://peiko.space/)

This repository is a **crypto wallet interface starter** built with **Next.js 15, React 19, and TypeScript** in a **Turborepo monorepo**.  
It is designed for Web3 demos, MVPs, and production-ready frontend foundations for digital wallet products.

The project includes a complete wallet landing experience: portfolio preview, asset list, send/receive dialogs, activity history, and security panel.  
It also contains a reusable UI layer (buttons, dialogs, cards, inputs, toasts, icons), REST API integration with mock data for wallet/swap/blockchain companies, internationalization via `next-intl`, theme support, and centralized error handling.

## What's inside

- Next.js App Router web app (`apps/web`)
- Wallet landing module (portfolio, assets, activity, send/receive flows)
- Reusable UI components and icons
- REST API client + mock endpoints (wallet, swap, blockchain companies)
- i18n setup with `next-intl` (messages, routing, middleware)
- Theme provider and toast notifications
- ESLint + TypeScript + Prettier tooling in a Turborepo workspace

## Requirements

- Node.js 20+
- pnpm 10.4.1+

## Setup

1. Install dependencies:

```bash
pnpm install
```

2. Create env file:

- `apps/web/.env`

## Run Web (dev)

```bash
pnpm dev:web
```

Default URL: [http://localhost:3000](http://localhost:3000)

## Run Web (production)

```bash
pnpm build:web
pnpm start:web
```
