# Patient Dashboard

A complete single-page application built with **Next.js 14**, **TypeScript**, and **TailwindCSS** for managing and viewing patient records. Fulfills all requirements from the frontend assignment.

## Live Demo

> Deploy to Vercel: `npx vercel` from the project root

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | TailwindCSS |
| Icons | Lucide React |
| Font | Inter (Google Fonts via next/font) |

## Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## Project Structure

```
src/app/
├── api/
│   └── patients/
│       ├── route.ts        ← GET /api/patients (Route Handler)
│       └── data.json       ← 1,000 patient records
├── components/
│   ├── Dashboard.tsx       ← Root client component, orchestrates all views
│   ├── PatientCard.tsx     ← Card grid item (React.memo)
│   ├── PatientTable.tsx    ← Table row view with memoized rows
│   ├── Toolbar.tsx         ← Search + filters + sort + view toggle (React.memo)
│   ├── Pagination.tsx      ← First/prev/pages/next/last (React.memo + useMemo)
│   ├── SkeletonLoader.tsx  ← Animated loading placeholders (React.memo)
│   └── StatsBar.tsx        ← Summary stats cards (React.memo)
├── lib/
│   └── usePatients.ts      ← Custom data-fetching hook (debounce, abort, state)
├── types/
│   └── patient.ts          ← All TypeScript interfaces + shared constants/utils
├── globals.css
├── layout.tsx
└── page.tsx
```

---

## API: `GET /api/patients`

Reads `data.json` from disk (cached in memory on first read) and supports full server-side filtering, sorting, and pagination.

### Query Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | `1` | Current page |
| `limit` | number | `12` | Items per page (max 100) |
| `search` | string | — | Search patient name or email |
| `medical_issue` | string | — | Filter by exact condition |
| `min_age` | number | — | Minimum age (inclusive) |
| `max_age` | number | — | Maximum age (inclusive) |
| `sort` | string | `patient_id` | Sort field: `patient_id` · `patient_name` · `age` · `medical_issue` |
| `order` | string | `asc` | Sort direction: `asc` · `desc` |

### Response Shape

```json
{
  "data": [ ...patients ],
  "total": 847,
  "page": 1,
  "limit": 12,
  "totalPages": 71
}
```

---

## Features Checklist

### Core Requirements
- [x] Next.js 14 App Router
- [x] TypeScript (strict)
- [x] TailwindCSS
- [x] Local API Route Handler reading `data.json`
- [x] Frontend consumes local API
- [x] Pagination (page / limit params)
- [x] Loading states (skeleton loaders)
- [x] Error handling with retry
- [x] **Search** — debounced 300ms, by name or email
- [x] **Filter 1** — by medical condition (10 options)
- [x] **Filter 2** — by age range (min / max)
- [x] **Sort by name** (A→Z / Z→A)
- [x] **Sort by age** (ascending / descending)
- [x] Sort by condition and ID (bonus)
- [x] Card view
- [x] Table/row view

### Bonus Criteria
- [x] Both card and row views implemented
- [x] Responsive grid (1 → 2 → 3 → 4 columns)
- [x] Debounced search (300ms)
- [x] Comprehensive error handling + retry button
- [x] Clear separation of concerns (hook / components / types / API)
- [x] Strict TypeScript throughout
- [x] Performance: `React.memo` on all leaf components
- [x] Performance: `useMemo` for card grid and page number list
- [x] Performance: `useCallback` for all state setters in hook
- [x] Performance: `AbortController` cancels stale fetch requests
- [x] Performance: Data cached in memory after first disk read
- [x] Inline code documentation and JSDoc comments

---

## Architectural Decisions

### 1. Server-side data layer
`route.ts` reads `data.json` once via `readFileSync`, caching in a module-level variable. All filtering, sorting, and pagination happens in Node.js — the client only receives the page it needs.

### 2. `usePatients` custom hook
All query state (search, filters, sort, page) lives in one hook. A single `useEffect` watching all params triggers re-fetches. This keeps `Dashboard.tsx` thin.

### 3. Debounced search with AbortController
Search updates a "raw" input state immediately (for responsive typing) and a "debounced" state after 300ms (for API calls). Each `useEffect` cleanup aborts the previous request, so fast typing never causes race conditions.

### 4. React.memo everywhere
All leaf components (`PatientCard`, `PatientRow`, `Toolbar`, `Pagination`, `StatsBar`, `SkeletonLoader`) are wrapped in `React.memo`. Combined with stable `useCallback` references for setters, this minimises unnecessary re-renders.

### 5. Shared type utilities
`src/app/types/patient.ts` exports not just interfaces but also helper functions (`getIssueColors`, `getAvatarColor`, `getInitials`) and constants (`MEDICAL_ISSUES`, `ISSUE_COLORS`). This avoids duplication across card and table components.

---

## Deployment

```bash
# Vercel (recommended)
npx vercel

# Or connect GitHub repo to vercel.com for CI/CD
```

The app is a standard Next.js project — no special environment variables needed.
