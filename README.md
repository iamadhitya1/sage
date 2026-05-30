# 🌿 Sage — AI Nutrition Coach

> **Your AI-powered nutrition coach. Log food naturally, track macros, build healthy habits.**

Sage is a full-stack nutrition tracking app built with React, Supabase, and AI-powered food logging. Users log meals by talking naturally — no tapping through menus. Sage handles the macros.

Built by **[Rewrite Labs](https://github.com/iamadhitya1)** · Part of the Rewrite Labs app suite.

---

## ✨ Features

### Core
- **AI Food Logging** — Type naturally ("I had a burrito bowl for lunch") → macros logged instantly
- **Voice Logging** — Speak your meal, Sage transcribes and logs it
- **Barcode Scanner** — Scan packaged food for instant nutrition data
- **Day Navigation** — Swipe back through your full meal history by date

### Tracking
- **Calorie + Macro Rings** — Live progress rings for calories, protein, carbs, fat
- **Water Tracker** — Log glasses throughout the day with one tap
- **Weight Logging** — Daily weight entries with trend tracking over time
- **Streak Tracker** — Consecutive days logged, with real streak calculation

### Intelligence
- **Sage Coach** — AI insights panel: protein gaps, calorie pacing, streak motivation
- **Weekly Insights** — 7-day calorie chart, macro breakdowns, AI pattern detection
- **AI Meal Planning** — Personalized weekly meal plan with swap, log, and recipe actions

### Account & Sync
- **Cross-device sync** — Sign in on any device, data follows you instantly
- **Supabase Auth** — Email/password authentication with secure session management
- **Row-level security** — Every user's data is isolated at the database level
- **CSV Export** — Download your full nutrition history anytime

### Monetization
- **Sage Pro** — $3.99/mo or $29.99/year (save 37%)
- **Razorpay Checkout** — India-first payment gateway, UPI + cards + wallets
- **Premium feature gating** — Free tier, Pro tier cleanly separated

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS 3 |
| Backend / Auth | Supabase (PostgreSQL + Auth + RLS) |
| Charts | Recharts |
| Payments | Razorpay |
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
# Fill in your Supabase URL, anon key, and Razorpay key

# Run locally
npm run dev
```

### Environment Variables

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_RAZORPAY_KEY_ID=rzp_live_your_key
```

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run the SQL schema from `supabase/schema.sql`
3. Enable email auth in Authentication → Settings
4. Copy your project URL and anon key into `.env.local`

---

## 📁 Project Structure

```
src/
├── screens/
│   ├── Auth.jsx          # Sign in / Sign up
│   ├── Onboarding.jsx    # 5-step personalized onboarding
│   ├── Dashboard.jsx     # Today view — macros, water, meals
│   ├── AILog.jsx         # Conversational food logging
│   ├── Insights.jsx      # Weekly charts and AI patterns
│   ├── Plan.jsx          # AI-generated meal plan
│   └── Profile.jsx       # Goals, weight, Premium, account
├── components/
│   ├── Toast.jsx         # Notification system
│   └── PremiumGate.jsx   # Pro feature gate
├── hooks/
│   ├── useAuth.js        # Supabase auth state
│   ├── useLocalStorage.js
│   └── useStreak.js      # Streak calculation
└── lib/
    ├── supabase.js       # Supabase client
    ├── dataService.js    # All DB read/write operations
    ├── razorpay.js       # Payment checkout
    └── exportCSV.js      # Data export
```

---

## 🔐 Security

- All API keys stored in environment variables, never committed
- Supabase Row Level Security on all tables
- No user data shared or sold
- Users can export or delete all their data at any time

---

## 💰 Pricing

| Plan | Price | Features |
|---|---|---|
| Free | $0 | Core logging, today's dashboard, basic macros |
| Pro Monthly | $3.99/mo | Full history, insights, meal planning, weight tracking, CSV export |
| Pro Yearly | $29.99/yr | Everything in Pro · Save 37% |

---

## 🏗 Built by Rewrite Labs

Sage is part of the **Rewrite Labs** product suite — a collection of AI-powered tools and apps.

> © 2026 Rewrite Labs. All rights reserved.  
> Source code is proprietary and confidential.
