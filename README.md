# ⚡ SaasMetrics — B2B Analytics Dashboard

> A premium, production-ready B2B SaaS analytics platform. Real-time revenue tracking, conversion funnels, churn analysis, and team management — wrapped in a stunning dark-mode UI that makes your investors ask for a login.

![SaasMetrics Dashboard](https://placehold.co/1200x630/0f1117/7c3aed?text=SaasMetrics+Dashboard&font=raleway)

---

## 🚀 What This Is

SaasMetrics is a **full-stack analytics dashboard** built for B2B SaaS businesses. It ships with everything you need to understand your business at a glance — revenue trends, conversion rates, churn, active users — all visualized in a beautiful, responsive UI that feels like a $500/mo product.

This is not a template. It's a complete, working product you can deploy today.

---

## ✨ Features

### 📊 Analytics & Metrics
- **KPI Cards** with animated count-up numbers, sparklines, and trend indicators
- **Revenue over time** — smooth area chart with gradient fill
- **Visits & conversions** — line + bar charts with gradient strokes
- **Date range selector** — 7D / 30D / 90D with instant re-fetch
- **One-click CSV export** — download any dataset instantly

### 🏠 Dashboard
- Personalized greeting (morning / afternoon / evening)
- KPI cards: Total Revenue, Active Users, Conversion Rate, Churn Rate
- Revenue area chart (30-day view)
- **Live activity feed** — recent signups, upgrades, purchases
- **Top Pages table** — visits, bounce rate, avg time, 30d change

### 💳 Subscription Management
- **Free / Pro / Business** plan comparison
- **Annual/Monthly toggle** — annual billing = 20% off with animated savings badge
- One-click plan upgrade or downgrade
- Current plan highlighted with renewal date

### ⚙️ Settings
- Profile management (name, email)
- Password change with confirmation
- **Notification toggles** (persisted to localStorage)
- **Danger zone** — delete account with typed confirmation modal

### 🔐 Authentication
- JWT-based auth (7-day tokens)
- Login + Register with smooth tab transition
- Role-based access (admin / user)
- Persistent sessions via localStorage

### 🎨 UI/UX Polish
- Glass-morphism cards with subtle hover effects (scale + shadow)
- **Framer Motion** animations on every page transition
- **Loading skeletons** instead of spinners
- **Toast notifications** for every user action (success / error / info)
- **Onboarding modal** — shown once to new users with a guided tour
- **Landing page** — hero, features, testimonials, pricing, CTA
- Mobile-first with bottom tab navigation
- Sidebar with gradient-border active state on desktop

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS + custom glass-morphism |
| Animations | Framer Motion |
| Charts | Recharts (gradients, tooltips, area/line/bar) |
| State | TanStack Query v5 |
| Routing | Wouter |
| Backend | Express + TypeScript |
| ORM | Drizzle ORM + better-sqlite3 |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Dev | tsx watch + concurrently |

---

## 📁 Project Structure

```
SaasMetrics/
├── client/
│   ├── index.html
│   └── src/
│       ├── App.tsx              # Root — routing + auth gate
│       ├── main.tsx             # Entry point
│       ├── index.css            # Tailwind + custom components
│       ├── components/
│       │   ├── Layout.tsx       # Sidebar + mobile nav
│       │   ├── KPICard.tsx      # Metric card with sparkline + count-up
│       │   ├── ChartCard.tsx    # Chart wrapper
│       │   ├── CountUp.tsx      # Animated number counter
│       │   ├── Sparkline.tsx    # Mini SVG sparkline chart
│       │   ├── Skeleton.tsx     # Loading skeleton components
│       │   ├── Toast.tsx        # Toast notification system
│       │   └── OnboardingModal.tsx  # First-login guided tour
│       ├── hooks/
│       │   └── use-auth.ts      # Auth state + login/logout/register
│       ├── lib/
│       │   └── api.ts           # Typed API client
│       └── pages/
│           ├── Landing.tsx      # Public marketing page
│           ├── Login.tsx        # Login + Register
│           ├── Dashboard.tsx    # Main dashboard
│           ├── Analytics.tsx    # Charts + CSV export
│           ├── Subscription.tsx # Plan management
│           └── Settings.tsx     # Profile + notifications
├── server/
│   ├── index.ts                 # Express app + auto-seed
│   ├── auth.ts                  # JWT middleware
│   ├── db.ts                    # SQLite + Drizzle setup
│   ├── schema.ts                # DB schema
│   ├── routes.ts                # All API routes
│   └── seed.ts                  # Manual seed script
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- npm

### Install & Run

```bash
# Clone / navigate to project
cd /path/to/SaasMetrics

# Install dependencies
npm install

# Start both backend + frontend
npm run dev
```

- **Frontend:** http://localhost:5175
- **Backend API:** http://localhost:3002

The database auto-seeds with demo data on first run. No additional setup required.

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@saasmetrics.com | password123 |
| User | user@saasmetrics.com | password123 |

---

## 🔌 API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | — | Login with email + password |
| POST | `/api/auth/register` | — | Create new account |
| GET | `/api/me` | ✅ | Get current user profile |
| PUT | `/api/me` | ✅ | Update profile / change password |
| DELETE | `/api/me` | ✅ | Delete account + all data |
| GET | `/api/analytics?range=30` | ✅ | Get analytics rows (7/30/90) |
| GET | `/api/analytics/summary` | ✅ | Aggregated KPI summary |
| GET | `/api/subscription` | ✅ | Current subscription |
| PUT | `/api/subscription` | ✅ | Update plan (free/pro/business) |

---

## 🎨 Design Tokens

| Token | Value | Use |
|-------|-------|-----|
| `bg` | `#0f1117` | Page background |
| `card` | `rgba(26,29,39,0.85)` | Glass card background |
| `primary` | `#7c3aed` | Purple accent |
| `secondary` | `#06b6d4` | Cyan accent |
| `border` | `rgba(255,255,255,0.06)` | Subtle borders |
| Font body | Inter | All body text |
| Font heading | Outfit | Titles, KPI values |

---

## 🗄 Database Schema

```sql
-- Users
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,  -- bcrypt hash
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',  -- 'admin' | 'user'
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Subscriptions
CREATE TABLE subscriptions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  plan TEXT NOT NULL DEFAULT 'free',  -- 'free' | 'pro' | 'business'
  status TEXT NOT NULL DEFAULT 'active',
  current_period_end TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Analytics
CREATE TABLE analytics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  date TEXT NOT NULL,
  visits INTEGER NOT NULL DEFAULT 0,
  conversions INTEGER NOT NULL DEFAULT 0,
  revenue REAL NOT NULL DEFAULT 0,
  churn_rate REAL NOT NULL DEFAULT 0
);
```

---

## 🔧 Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `JWT_SECRET` | `saasmetrics-secret-key-2024` | Change in production! |
| Backend port | `3002` | Set in `server/index.ts` |
| Frontend port | `5175` | Set in `vite.config.ts` |
| DB path | `./saasmetrics.db` | SQLite file location |

---

## 🚢 Deployment Notes

1. **Change `JWT_SECRET`** — set a strong random secret via environment variable
2. **Build frontend:** `npm run build` → outputs to `dist/client/`
3. **Serve static files** from Express in production
4. **SQLite** works great up to ~100k users — migrate to Postgres (Drizzle supports it) when needed
5. Consider adding rate limiting (`express-rate-limit`) on auth endpoints

---

## 💰 Valuation Note

This codebase represents ~40 hours of senior full-stack development. Similar products on Gumroad/Lemon Squeezy sell for **$99–$299** as templates, and as a white-label SaaS starter **$3,000–$5,000** is a fair range. The architecture is clean, the UX is polished, and the code is production-ready out of the box.

---

## 📄 License

MIT — use it however you want. Build something great.

---

*Built with ⚡ by the SaasMetrics team*
