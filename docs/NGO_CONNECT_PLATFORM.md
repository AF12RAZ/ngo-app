# NGO Connect — Single platform overview

One **Firebase project**, **two clients**: the **member app** (end users) and the **super admin dashboard** (web). This document is the **single place** that describes both; keep it updated as you ship.

---

## Code layout (important)

| Client | Location | Role |
|--------|----------|------|
| **Super admin dashboard** | `ngo-dashboard/admin-dashboard/` | React + Vite — **already built** (UI complete; backend wiring mostly still mock — see below). |
| **Member mobile app** | **New project** — create when you start (folder name your choice). | Phone auth → NGOs → forms → payment → Home / Activities / Cases / Profile / Notifications. |

**Out of scope for this roadmap:** The existing **`ngo_super_app`** Flutter folder elsewhere on disk is **not** part of this effort — **leave it as-is**; do not migrate from it or rely on it for NGO Connect unless you consciously decide otherwise later.

---

## Firebase (one backend)

- **Dashboard** loads config from **`admin-dashboard/.env.local`** — keys match **Firebase Console → Project settings → Your apps → Web app** (`VITE_FIREBASE_*`). See `admin-dashboard/.env.example` for the full list.
- **Member app** will use the **same Firebase project** (`projectId`, etc.) via the **iOS / Android / Web** app entries you add in the same console when the new app project is created.
- **Services in play:** Auth (phone for members; email/password or same project with different providers for super admin), Firestore, Storage (PDFs, payment proofs, photos), Cloud Functions (payment verification, duplicate activity titles, promotions to custom claims).

---

## Product map

| Surface | Who | Job |
|--------|-----|-----|
| **Member app** | Public / members | Phone login → register → pick NGO(s) → form(s) → pay → Home / Activities / Cases / Profile / Notifications |
| **Super admin dashboard** (web) | Super admin | Members, approvals, payments, cases, global activities, **assign location admins** |
| **Location admin** (later) | Delegates | Create/manage **activities** for their area; **no duplicate activity titles** (enforce in Cloud Function or transaction) |

---

## Build order (shared plan)

1. **Identity & NGO catalogue** — Phone OTP; list/detail for the five NGOs (from Firestore `ngos` when wired).
2. **Per-NGO registration** — Applications + Storage for attachments.
3. **Payment** — Gateway (e.g. Razorpay) + Function to verify → update Firestore membership/payment state.
4. **Member home** — Activities (filters), cases (read-only), profile, notifications.
5. **Super admin** — Extends current dashboard: approve, publish, assign location admins.

---

## Dashboard — current state (`admin-dashboard/`)

- **Done:** Full route set (Dashboard, NGOs, Members, Applications, Activities, Cases, Location Admins, Notifications, Settings), dark design system, charts, modals/tables, **Firebase SDK init** (`src/lib/firebase.ts`).
- **Auth:** In **dev**, a **mock user** is used so you can browse without signing in. In **production build**, **email/password** sign-in is used for the super admin (different from members’ phone auth — same Firebase project is fine).
- **Not done yet:** Firestore/Storage reads and writes replace `src/lib/mockData.ts`; Applications **Approve/Reject** are not persisted; sidebar numeric badges are hard-coded.

**Next for dashboard (when mobile + schema are underway):** Point each screen at the **same collections** the app will use (`ngos`, `users`, `applications`, `memberships`, `payments`, `activities`, `cases`, etc.—exact names in your finalized schema).

---

## Member app — starting now

- Create a **new** mobile project (recommended: Flutter or React Native — pick one stack and stick to it).
- Add **Firebase** using the **same** `google-services.json` / `GoogleService-Info.plist` / web config generated for that app's registration in Firebase Console.
- Implement phases **A → D** above; align field names with whatever you freeze in Firestore so the dashboard can share queries and security rules.

---

## Single source of truth

- **This file:** product + folders + Firebase + phased plan for **both** clients.
- **Implementation detail:** Replace mock types in `admin-dashboard/src/lib/mockData.ts` with real types + Firestore modules as you go; optionally add **`DATA_MODEL.md`** later only if this file grows too large — until then, keep schema notes in sections here or inline in code comments.

Last updated from repo state: dashboards UI-complete / mock-backed; member app greenfield; `ngo_super_app` explicitly excluded.
