import { useState, useEffect } from 'react'
import Dashboard from './screens/Dashboard.jsx'
import AILog from './screens/AILog.jsx'
import Insights from './screens/Insights.jsx'
import Plan from './screens/Plan.jsx'
import Profile from './screens/Profile.jsx'
import Onboarding from './screens/Onboarding.jsx'
import Auth from './screens/Auth.jsx'
import PrivacyPolicy from './screens/PrivacyPolicy.jsx'
import Terms from './screens/Terms.jsx'
import { ToastProvider } from './components/Toast.jsx'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { useAuth } from './hooks/useAuth.js'
import { usePro } from './hooks/usePro.js'
import { calcStreak } from './hooks/useStreak.js'
import { isConfigured } from './lib/supabase.js'
import * as db from './lib/dataService.js'

function TermsGate({ onAgree }) {
  const [agreed, setAgreed] = useState(false)
  const [legalView, setLegalView] = useState(null)

  if (legalView === 'privacy') return <PrivacyPolicy onBack={() => setLegalView(null)} />
  if (legalView === 'terms') return <Terms onBack={() => setLegalView(null)} />

  return (
    <div className="min-h-screen bg-[#0a0f0a] flex flex-col items-center justify-center px-7">
      <div className="w-full max-w-xs">
        <div className="flex items-center gap-2.5 justify-center mb-10">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#52B788] to-[#2d6a4f] flex items-center justify-center shadow-lg shadow-[#52B788]/20">
            <span className="text-black font-bold text-sm">S</span>
          </div>
          <span className="text-[#52B788] font-semibold tracking-widest text-sm uppercase">Sage</span>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">We've updated our terms</h1>
          <p className="text-[#4a6a4a] text-sm leading-relaxed">
            Please review and agree to continue using Sage.
          </p>
        </div>

        <div className="bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-4 mb-4 space-y-3">
          <button onClick={() => setLegalView('terms')}
            className="w-full flex items-center justify-between py-2.5 px-1 rounded-xl hover:bg-[#1a2e1a]/40 transition-colors">
            <div className="flex items-center gap-3">
              <span>📄</span>
              <span className="text-white text-sm font-medium">Terms of Service</span>
            </div>
            <span className="text-[#3a5a3a] text-xs">Read →</span>
          </button>
          <div className="h-px bg-[#1a2e1a]" />
          <button onClick={() => setLegalView('privacy')}
            className="w-full flex items-center justify-between py-2.5 px-1 rounded-xl hover:bg-[#1a2e1a]/40 transition-colors">
            <div className="flex items-center gap-3">
              <span>🔒</span>
              <span className="text-white text-sm font-medium">Privacy Policy</span>
            </div>
            <span className="text-[#3a5a3a] text-xs">Read →</span>
          </button>
        </div>

        <button onClick={() => setAgreed(!agreed)}
          className="w-full flex items-center gap-3 p-4 rounded-2xl border bg-[#111a11] border-[#1e3a1e] mb-4 text-left">
          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 ${agreed ? 'bg-[#52B788] border-[#52B788]' : 'border-[#2a4a2a]'}`}>
            {agreed && <span className="text-black text-[10px] font-bold">✓</span>}
          </div>
          <p className="text-[#6a9a6a] text-sm leading-snug">
            I agree to the{' '}
            <span onClick={e => { e.stopPropagation(); setLegalView('terms') }} className="text-[#52B788] underline">Terms</span>
            {' '}and{' '}
            <span onClick={e => { e.stopPropagation(); setLegalView('privacy') }} className="text-[#52B788] underline">Privacy Policy</span>
          </p>
        </button>

        <button onClick={onAgree} disabled={!agreed}
          className="w-full bg-[#52B788] hover:bg-[#3da070] disabled:opacity-40 text-black font-semibold py-4 rounded-2xl transition-all duration-200 active:scale-95">
          Continue to Sage
        </button>
      </div>
    </div>
  )
}

const NAV = [
  { id: 'dashboard', label: 'Today', icon: '◉' },
  { id: 'log', label: 'Log', icon: '✦' },
  { id: 'insights', label: 'Insights', icon: '◈' },
  { id: 'plan', label: 'Plan', icon: '▦' },
  { id: 'profile', label: 'Me', icon: '◎' },
]

const TODAY = new Date().toISOString().split('T')[0]

const DEFAULT_USER = {
  name: '', goal: 'maintain',
  cal: 2100, protein: 160, carbs: 200, fat: 65, water: 8,
  weight: null, isPremium: false, weightUnit: 'kg',
}

export default function App() {
  // ── Auth ──────────────────────────────────────────────────────────────────
  const { user: authUser, loading: authLoading, signOut } = useAuth()
  const { isPro, activatePro } = usePro(authUser?.id)

  // ── Local state (used when Supabase not configured OR as cache) ───────────
  const [hasAgreedTerms, setHasAgreedTerms] = useLocalStorage('sage_terms_agreed', false)
  const [hasOnboarded, setHasOnboarded] = useLocalStorage('sage_onboarded', false)
  const [localUser, setLocalUser] = useLocalStorage('sage_user', DEFAULT_USER)
  const [localHistory, setLocalHistory] = useLocalStorage('sage_history', {
    [TODAY]: [
      { id: 1, name: 'Greek yogurt with berries', time: '8:14 AM', cal: 210, protein: 18, carbs: 24, fat: 6 },
      { id: 2, name: 'Grilled chicken + brown rice', time: '12:30 PM', cal: 480, protein: 42, carbs: 38, fat: 11 },
      { id: 3, name: 'Handful of almonds', time: '3:20 PM', cal: 160, protein: 6, carbs: 6, fat: 14 },
    ]
  })
  const [localWater, setLocalWater] = useLocalStorage('sage_water', { [TODAY]: 3 })
  const [localWeights, setLocalWeights] = useLocalStorage('sage_weights', {})
  const [activeTab, setActiveTab] = useLocalStorage('sage_tab', 'dashboard')
  const [viewDate, setViewDate] = useState(TODAY)

  // ── Cloud state (when Supabase is configured and user is logged in) ────────
  const [cloudUser, setCloudUser] = useState(null)
  const [cloudHistory, setCloudHistory] = useState({})
  const [cloudWater, setCloudWater] = useState({})
  const [cloudWeights, setCloudWeights] = useState({})
  const [syncing, setSyncing] = useState(false)
  const [cloudOnboarded, setCloudOnboarded] = useState(false)

  const useCloud = isConfigured && !!authUser

  // ── Sync from cloud when user logs in ─────────────────────────────────────
  useEffect(() => {
    if (!useCloud) return
    setSyncing(true)
    Promise.all([
      db.getProfile(authUser.id),
      db.getWeights(authUser.id),
      db.getWater(authUser.id, TODAY),
      loadRecentMeals(authUser.id),
    ]).then(([profile, weights, todayWater, history]) => {
      if (profile) {
        setCloudUser(profile)
        setCloudOnboarded(true)
      }
      setCloudWeights(weights)
      setCloudWater({ [TODAY]: todayWater })
      setCloudHistory(history)
      setSyncing(false)
    }).catch(() => {
      // Sync failed — fall back gracefully, don't leave user stuck
      setSyncing(false)
    })
  }, [authUser])

  async function loadRecentMeals(userId) {
    const start = new Date(); start.setDate(start.getDate() - 30)
    const startStr = start.toISOString().split('T')[0]
    const meals = await db.getMealsRange(userId, startStr, TODAY)
    const grouped = {}
    for (const meal of meals) {
      if (!grouped[meal.date]) grouped[meal.date] = []
      grouped[meal.date].push(meal)
    }
    return grouped
  }

  // ── Derived state — cloud takes priority over local ───────────────────────
  const user = useCloud ? (cloudUser || DEFAULT_USER) : localUser
  const history = useCloud ? cloudHistory : localHistory
  const water = useCloud ? cloudWater : localWater
  const weights = useCloud ? cloudWeights : localWeights
  const onboarded = useCloud ? cloudOnboarded : hasOnboarded

  const goals = { cal: user.cal || 2100, protein: user.protein || 160, carbs: user.carbs || 200, fat: user.fat || 65, water: user.water || 8 }
  const todayMeals = history[viewDate] || []
  const totals = todayMeals.reduce(
    (acc, m) => ({ cal: acc.cal + m.cal, protein: acc.protein + m.protein, carbs: acc.carbs + m.carbs, fat: acc.fat + m.fat }),
    { cal: 0, protein: 0, carbs: 0, fat: 0 }
  )
  const streak = calcStreak(history)
  const todayWater = water[TODAY] || 0

  // ── Actions ───────────────────────────────────────────────────────────────
  const addMeal = async (meal) => {
    const newMeal = { ...meal, id: Date.now() }
    if (useCloud) {
      const saved = await db.insertMeal(authUser.id, TODAY, meal)
      setCloudHistory(prev => ({ ...prev, [TODAY]: [...(prev[TODAY] || []), saved] }))
    } else {
      setLocalHistory(prev => ({ ...prev, [TODAY]: [...(prev[TODAY] || []), newMeal] }))
    }
    setViewDate(TODAY)
  }

  const deleteMeal = async (id) => {
    if (useCloud) {
      await db.deleteMeal(id)
      setCloudHistory(prev => ({ ...prev, [viewDate]: (prev[viewDate] || []).filter(m => m.id !== id) }))
    } else {
      setLocalHistory(prev => ({ ...prev, [viewDate]: (prev[viewDate] || []).filter(m => m.id !== id) }))
    }
  }

  const addWater = async () => {
    const next = Math.min(todayWater + 1, goals.water)
    if (useCloud) { await db.setWater(authUser.id, TODAY, next); setCloudWater(prev => ({ ...prev, [TODAY]: next })) }
    else setLocalWater(prev => ({ ...prev, [TODAY]: next }))
  }

  const removeWater = async () => {
    const next = Math.max(todayWater - 1, 0)
    if (useCloud) { await db.setWater(authUser.id, TODAY, next); setCloudWater(prev => ({ ...prev, [TODAY]: next })) }
    else setLocalWater(prev => ({ ...prev, [TODAY]: next }))
  }

  const handleLogWeight = async (w) => {
    if (useCloud) { await db.logWeight(authUser.id, TODAY, w); setCloudWeights(prev => ({ ...prev, [TODAY]: w })) }
    else setLocalWeights(prev => ({ ...prev, [TODAY]: w }))
  }

  const setUser = async (updater) => {
    const updated = typeof updater === 'function' ? updater(user) : updater
    if (useCloud) {
      await db.upsertProfile(authUser.id, updated)
      setCloudUser(updated)
    } else {
      setLocalUser(updated)
    }
  }

  const finishOnboarding = async (userData) => {
    const full = { ...DEFAULT_USER, ...userData }
    setHasAgreedTerms(true)
    if (useCloud) {
      await db.upsertProfile(authUser.id, full)
      setCloudUser(full)
      setCloudOnboarded(true)
    } else {
      setLocalUser(full)
      setHasOnboarded(true)
    }
  }

  const handleSignOut = async () => {
    await signOut()
  }

  // ── Loading state ─────────────────────────────────────────────────────────
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0a0f0a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#52B788] to-[#2d6a4f] flex items-center justify-center animate-pulse">
            <span className="text-black font-bold">S</span>
          </div>
          <p className="text-[#3a5a3a] text-xs">Loading…</p>
        </div>
      </div>
    )
  }

  // ── Auth gate (only when Supabase is configured) ───────────────────────────
  if (isConfigured && !authUser) {
    return <Auth onAuth={() => {}} />
  }

  // ── Onboarding (includes terms agreement as first step) ───────────────────
  if (!onboarded && !(syncing && useCloud)) {
    return <Onboarding onFinish={finishOnboarding} />
  }

  // ── Terms gate for existing users ─────────────────────────────────────────
  if (!hasAgreedTerms) {
    return <TermsGate onAgree={() => setHasAgreedTerms(true)} />
  }

  // ── Sync spinner ──────────────────────────────────────────────────────────
  if (syncing) {
    return (
      <div className="min-h-screen bg-[#0a0f0a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#52B788] to-[#2d6a4f] flex items-center justify-center">
            <span className="text-black font-bold">S</span>
          </div>
          <p className="text-[#52B788] text-xs animate-pulse">Syncing your data…</p>
        </div>
      </div>
    )
  }

  const screens = {
    dashboard: (
      <Dashboard meals={todayMeals} totals={totals} goals={goals}
        onNav={setActiveTab} streak={streak}
        water={todayWater} onAddWater={addWater} onRemoveWater={removeWater}
        history={history} viewDate={viewDate} setViewDate={setViewDate}
        onDeleteMeal={deleteMeal} user={user}
      />
    ),
    log: <AILog onAddMeal={addMeal} onNav={setActiveTab} user={user} />,
    insights: <Insights history={history} totals={totals} goals={goals} streak={streak} weights={weights} isPremium={isPro} onNav={setActiveTab} user={user} />,
    plan: <Plan goals={goals} user={user} isPremium={isPro} onAddMeal={addMeal} onNav={setActiveTab} />,
    profile: (
      <Profile user={user} setUser={setUser} weights={weights}
        logWeight={handleLogWeight} streak={streak} history={history}
        goals={goals} authUser={authUser} onSignOut={handleSignOut}
        isCloud={useCloud} isPro={isPro} activatePro={activatePro}
      />
    ),
  }

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#0a0f0a] flex flex-col max-w-md mx-auto relative">
        {useCloud && (
          <div className="fixed top-3 right-3 z-50 flex items-center gap-1.5 bg-[#0d1a10] border border-[#1e3a1e] rounded-full px-2.5 py-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#52B788]" />
            <span className="text-[#52B788] text-[9px] font-medium">Synced</span>
          </div>
        )}

        <div className="flex-1 overflow-y-auto pb-20">
          {screens[activeTab]}
        </div>

        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-[#0a0f0a]/95 backdrop-blur-xl border-t border-[#1a2e1a] px-1 py-2 z-50">
          <div className="flex justify-around">
            {NAV.map(n => (
              <button key={n.id} onClick={() => setActiveTab(n.id)}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 ${activeTab === n.id ? 'text-[#52B788]' : 'text-[#2a4a2a]'}`}>
                <span className={`text-base leading-none transition-all duration-200 ${activeTab === n.id ? 'scale-110' : ''}`}>{n.icon}</span>
                <span className="text-[10px] font-medium tracking-wide">{n.label}</span>
                {activeTab === n.id && <span className="w-1 h-1 rounded-full bg-[#52B788]" />}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </ToastProvider>
  )
}
