# NGO Connect — Super Admin Dashboard

Premium dark-themed admin console for managing 5 NGOs (ACBI, NCR & ACB, IHRPC, MNHO, FCT) under a unified humanitarian platform.

Built with: **React + TypeScript + Vite + Tailwind + lucide-react + recharts**.

Design system inspired by FinPoint (carbon dark, data dense) and Resq.io (electric blue accents).

---

## Quick start

```bash
cd admin-dashboard
npm install
npm run dev
```

The app starts at `http://localhost:5173`.

> Login screen credentials are pre-filled — click **Sign in to console** to enter the dashboard.

---

## Features included (mock data)

- **Auth**: login screen with role-aware UI
- **Dashboard**: KPI cards, approvals trend chart, members-by-NGO chart, NGO snapshot grid, live feed
- **NGOs**: list of all 5 organizations with NGO-specific accent colors
- **NGO Detail**: tabbed view with Overview, **Membership Form (PDF upload)**, Payment, Members, Activities, Cases
- **Members**: searchable/filterable table with bulk actions, member detail drawer
- **Applications & Payments**: pending verification queue with payment proof preview, approve/reject
- **Activities**: list + calendar view, create activity modal with duplicate detection warning
- **Cases**: case cards with priority and status, create case modal
- **Location Admins**: assign and revoke location admins by state/district/NGO
- **Notifications**: composer with audience targeting, sent/scheduled/draft history
- **Settings**: profile + security tabs

---

## Design system

The full design system lives in [`src/index.css`](src/index.css):

- **Surfaces**: `#0A0D16` page → `#111520` cards → `#181D2E` nested → `#1E2440` inputs
- **Borders**: razor-thin `0.5px solid #1A2038`
- **Primary**: `#3D5CDB` (button) / `#4F6EF7` (links, accents)
- **NGO accents**: IHRPC=blue, NCR=green, ACBI=amber, MNHO=teal, FCT=red, ACBI(alt)=purple
- **Typography**: Inter only, with `text-display`, `text-h1/h2/h3`, `text-label`, `text-section`
- **Radius**: 6/8/12/16/20/24/999 px scale (`--r1` through `--r7`)
- **Motion**: `120ms cubic-bezier(0.16, 1, 0.3, 1)` on all interactive elements

### Absolute rules followed

- No gradients
- No `backdrop-filter`/`blur()`
- No box-shadows except `btn-primary:hover` glow
- No pure black/white as backgrounds
- No `!important`
- No border-radius > 24px (except pills via `--r7`)

---

## Project structure

```
admin-dashboard/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── src/
│   ├── index.css              # full design system
│   ├── main.tsx
│   ├── App.tsx                # router
│   ├── lib/
│   │   ├── cn.ts              # classnames helper
│   │   └── mockData.ts        # all NGO + member + activity mock data
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Topbar.tsx
│   │   └── ui/
│   │       ├── Badge.tsx       # Badge, NgoBadge, StatusBadge
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Empty.tsx
│   │       └── Modal.tsx       # Modal + Drawer
│   └── pages/
│       ├── Login.tsx
│       ├── Dashboard.tsx
│       ├── NGOs.tsx
│       ├── NGODetail.tsx       # PDF form upload
│       ├── Members.tsx
│       ├── Applications.tsx
│       ├── Activities.tsx
│       ├── Cases.tsx
│       ├── LocationAdmins.tsx
│       ├── Notifications.tsx
│       └── Settings.tsx
```

---

## Next phase: backend wiring

When ready, replace mock data in `src/lib/mockData.ts` with Firebase calls:

- `firebase_auth` for admin login
- `firestore` for NGOs, members, applications, activities, cases
- `firebase_storage` for PDF form uploads + payment proof images
- `cloud_functions` for approval workflows and duplicate prevention
- `firebase_messaging` for push notifications

---

## Available scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build
