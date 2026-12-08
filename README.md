# 🌿 Sage — AI Nutrition Coach

> **Your AI-powered nutrition coach. Log food naturally, track macros, build healthy habits.**

Sage is a full-stack nutrition tracking app built with React, Supabase, and AI-powered food logging. Users log meals by talking naturally — no tapping through menus. Sage handles the macros.

Built by **[Rewrite Labs](https://github.com/iamadhitya1)** · Part of the Rewrite Labs app suite.

---

## ✨ Features

### Core
- **AI Food Logging** — Type naturally ("I had a burrito bowl for lunch") → macros logged instantly
- **Day Navigation** — Swipe back through your full meal history by date

### Tracking
- **Calorie + Macro Rings** — Live progress rings for calories, protein, carbs, fat
- **Water Tracker** — Log glasses throughout the day with one tap
- **Weight Logging** — Daily weight entries with trend tracking over time
- **Streak Tracker** — Consecutive days logged, with real streak calculation

### Intelligence
- **Weekly Insights** — 7-day calorie chart, macro breakdowns, AI pattern detection
- **AI Meal Planning** — Personalized weekly meal plan

### Account & Sync
- **Cross-device sync** — Sign in on any device, data follows you instantly
- **Supabase Auth** — Email/password authentication with secure session management
- **Row-level security** — Every user's data is isolated at the database level
- **CSV Export** — Download your full nutrition history anytime

### Monetization
- **Sage Pro** — ₹399/mo or ₹2,999/year (save 37%)
- **Razorpay Subscriptions** — Server-side subscription creation with HMAC payment verification
- **Premium feature gating** — Free tier, Pro tier cleanly separated

### Legal
- **Terms of Service & Privacy Policy** — Built-in legal pages
- **Consent gate** — Users must agree before using the app; consent saved to localStorage

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS 3 |
| Backend / Auth | Supabase (PostgreSQL + Auth + RLS) |
| Serverless API | Vercel Functions (`api/`) |
| Charts | Recharts |
| Payments | Razorpay (subscriptions) |
| Hosting | Vercel |
| Icons | Lucide React |

---

## 🗃 Database Schema

```sql
-- User profiles & goals
profiles (user_id, name, goal, cal, protein, carbs, fat, water, weight, is_premium)

-- Meal history
meals (id, user_id, date, name, time, cal, protein, carbs, fat, created_at)

-- Water intake
water_logs (user_id, date, glasses)

-- Weight entries
weight_logs (user_id, date, weight)
```

All tables have Row Level Security — users can only read/write their own data.

---

## 🚀 Local Setup

```bash
# Clone the repo
git clone https://github.com/iamadhitya1/sage.git
cd sage

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Fill in your keys (see below)

# Run locally
npm run dev
```

### Environment Variables

```env
# Frontend
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_RAZORPAY_KEY_ID=rzp_live_your_key

# Server-side only (Vercel env vars — never prefix with VITE_)
RAZORPAY_KEY_ID=rzp_live_your_key
RAZORPAY_KEY_SECRET=your_secret
```

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run the SQL schema above
3. Enable email auth in Authentication → Settings
4. Copy your project URL and anon key into `.env.local`

---

## 📁 Project Structure

```
src/
├── screens/
│   ├── Auth.jsx            # Sign in / Sign up
│   ├── Onboarding.jsx      # 6-step onboarding (includes terms agreement)
│   ├── Dashboard.jsx       # Today view — macros, water, meals
│   ├── AILog.jsx           # Conversational food logging
│   ├── Insights.jsx        # Weekly charts and AI patterns
│   ├── Plan.jsx            # AI-generated meal plan
│   ├── Profile.jsx         # Goals, weight, Premium, account
│   ├── PrivacyPolicy.jsx   # In-app privacy policy
│   └── Terms.jsx           # In-app terms of service
├── components/
│   ├── Toast.jsx           # Notification system
│   └── PremiumGate.jsx     # Pro feature gate
├── hooks/
│   ├── useAuth.js          # Supabase auth state
│   ├── usePro.js           # Razorpay subscription status
│   ├── useLocalStorage.js
│   └── useStreak.js        # Streak calculation
└── lib/
    ├── supabase.js         # Supabase client
    ├── dataService.js      # All DB read/write operations
    ├── razorpay.js         # Subscription checkout flow
    └── exportCSV.js        # Data export

api/
├── _auth.js                # Shared auth middleware (Supabase JWT verification)
├── meals.js                # CRUD for meal logs
├── profile.js              # User profile read/write
├── water.js                # Water intake logging
├── weight.js               # Weight entries
├── clear-data.js           # Delete all user data
├── create-subscription.js  # Creates Razorpay subscription server-side
├── verify-payment.js       # Verifies HMAC payment signature
└── verify-subscription.js  # Checks subscription active status

scripts/
└── build-vercel.mjs        # Custom deploy script (deploys outside git repo)
```

---

## 💳 Payment Flow

1. User picks plan → frontend calls `/api/create-subscription`
2. Server creates Razorpay subscription → returns `subscription_id`
3. Razorpay checkout opens with `subscription_id`
4. On payment success → frontend calls `/api/verify-payment` (HMAC verification)
5. `subscriptionId` saved to localStorage → `usePro` hook manages Pro state
6. On each app load → `/api/verify-subscription` confirms subscription still active

---

## 🔐 Security

- All secret keys in environment variables, never committed
- Supabase Row Level Security on all tables
- Razorpay payment signature verified server-side (HMAC-SHA256)
- No user data shared or sold
- Users can export or delete all their data at any time

---

## 💰 Pricing

| Plan | Price | Features |
|---|---|---|
| Free | ₹0 | Core logging, today's dashboard, basic macros |
| Pro Monthly | ₹399/mo | Full history, insights, meal planning, weight tracking, CSV export |
| Pro Yearly | ₹2,999/yr | Everything in Pro · Save 37% |

---

## 🚢 Deploy

```powershell
npm run build:vercel
cd ..\sage-deploy
vercel --prod
```

The build script copies `dist/`, `api/`, and `vercel.json` into a sibling deploy folder outside the git repo (required for Vercel Hobby plan).

---

## 🏗 Built by M. Adhitya

Sage is built and maintained by **[M. Adhitya](https://iamadhitya.vercel.app)** — builder at [Rewrite Labs](https://rewritelabs.vercel.app) personal studio, final-year B.Tech Computer Engineering student.

> © 2026 [M. Adhitya](https://iamadhitya.vercel.app) · Rewrite Labs. All rights reserved.  
> Source code is proprietary and confidential.

---

## Set up on a new laptop

Install [Git](https://git-scm.com) and [Node.js 22](https://nodejs.org). Then:

```powershell
git clone https://github.com/iamadhitya1/sage.git sage
```

```powershell
cd sage
```

```powershell
npm ci
```

### Keys

Create `.env.local` in the project folder. Never commit it. Add the same values in the Vercel
project under Settings, Environment Variables.

| Name | Where to get it |
|---|---|
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk dashboard, API keys |
| `CLERK_SECRET_KEY` | Clerk dashboard, API keys (server only) |
| `DATABASE_URL` | Neon console, connection string |
| `VITE_RAZORPAY_KEY_ID` | Razorpay dashboard, API keys (public key id) |
| `RAZORPAY_KEY_ID` | Razorpay dashboard, API keys |
| `RAZORPAY_KEY_SECRET` | Razorpay dashboard, API keys (server only) |

### Database

Create a Postgres database at https://neon.tech and run `schema.sql` in its SQL editor. This creates
empty tables. It does not restore user data.

### Run, test and deploy

```powershell
npm run dev
```

```powershell
npm test
```

`npm run dev` serves the frontend only. The functions in `api/` run on Vercel (or with `npx vercel dev`).

Deploy. Link the project once. The build script then writes a separate deploy folder:

```powershell
npx vercel link --project sage
```

```powershell
npm run build:vercel
```

```powershell
cd ../sage-deploy
```

```powershell
npx vercel --prod
```

## Licence

All rights reserved. See [LICENSE](LICENSE).
