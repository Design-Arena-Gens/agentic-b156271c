# Agentic Automation Command Center

Next.js 14 + Tailwind command hub that orchestrates AI-driven businesses (dropshipping, affiliate, freelancing, and ebook IP) for a Diwali-scale blitz. The interface ships with live metrics, launch roadmaps, automation architecture, and an import-ready Activepieces workflow JSON.

## ✨ Highlights

- Opinionated execution dashboard designed for solo founders running multiple revenue streams via AI agents.
- Four battle-tested business blueprints spanning marketplaces, affiliate media, client services, and digital IP.
- Automation stack mapping with playbooks covering intelligence, execution, and growth layers.
- Revenue and cashflow projections visualized with Chart.js and fed by Supabase-ready schema suggestions.
- Activepieces automation JSON for SKU intelligence, storefront fulfilment, omnichannel content, and lead nurturing.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.

## 🧠 Automation Workflow

- Import `automation/activepieces/diwali-multi-biz.json` into an Activepieces instance (cloud or self-hosted).
- Configure connectors (Supabase, Telegram, Interakt WhatsApp, Buffer, Google Sheets, Notion) and drop in real IDs.
- Enable schedules + webhooks to activate the unified automation spine across all business lines.

## 📂 Structure

```
├── app/                 # App Router pages and global styles
├── components/          # UI blocks for metrics, blueprints, automation, analytics
├── data/                # Typed data sets powering the interface
├── automation/          # Activepieces importable workflow JSON
├── tailwind.config.ts   # Tailwind theme customizations
└── ...
```

## 🧪 Scripts

- `npm run dev` – development server with hot reload
- `npm run build` – production build
- `npm start` – run production build
- `npm run lint` – lint with Next.js rules

## 🛡️ License

MIT — adapt, remix, and ship at scale.
