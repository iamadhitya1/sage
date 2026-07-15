import { useState } from 'react'
import { useToast } from '../components/Toast.jsx'
import { openRazorpayCheckout, PLANS } from '../lib/razorpay.js'
import { usePro } from '../hooks/usePro.js'
import { exportMealsCSV } from '../lib/exportCSV.js'
import { clearUserData } from '../lib/dataService.js'
import PrivacyPolicy from './PrivacyPolicy.jsx'
import Terms from './Terms.jsx'

const TODAY = new Date().toISOString().split('T')[0]
const GOAL_ICONS = { lose: '🔥', maintain: '⚖️', gain: '💪', performance: '⚡' }
const GOAL_LABELS = { lose: 'Losing weight', maintain: 'Staying healthy', gain: 'Building muscle', performance: 'Performance' }

export default function Profile({ user, setUser, weights, logWeight, streak, history, goals, authUser, onSignOut, isCloud, isPro, activatePro, getToken }) {
  const toast = useToast()
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [weightInput, setWeightInput] = useState('')
  const [form, setForm] = useState({ ...user })
  const weightUnit = user.weightUnit || 'kg'
  const [showPremiumModal, setShowPremiumModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('yearly')
  const [paymentLoading, setPaymentLoading] = useState(false)
  const [legalView, setLegalView] = useState(null) // 'privacy' | 'terms' | null

  const totalDaysLogged = Object.values(history).filter(d => d.length > 0).length
  const totalMeals = Object.values(history).flat().length
  const currentWeight = weights[TODAY] || user.weight || null
  const firstWeight = Object.values(weights)[0] || user.weight || null
  const weightDiff = firstWeight && currentWeight ? (firstWeight - currentWeight).toFixed(1) : null

  const saveForm = async () => {
    setSaving(true)
    try {
      await setUser(prev => ({ ...prev, ...form }))
      setEditing(false)
      toast({ message: 'Goals saved ✓', type: 'success' })
    } catch {
      toast({ message: 'Failed to save — please try again', type: 'error' })
    }
    setSaving(false)
  }

  const handleLogWeight = async () => {
    if (!weightInput) return
    try {
      await logWeight(parseFloat(weightInput))
      setWeightInput('')
      toast({ message: `Weight logged: ${weightInput} lbs`, type: 'success' })
    } catch {
      toast({ message: 'Could not save weight', type: 'error' })
    }
  }

  const handleExport = () => {
    try {
      exportMealsCSV(history, user.name)
      toast({ message: `Exported ${totalMeals} meals as CSV`, type: 'success' })
    } catch {
      toast({ message: 'Export failed — please try again', type: 'error' })
    }
  }

  const handleClearData = async () => {
    if (!confirm('This will permanently delete all your meal history, water logs and weight entries. Are you sure?')) return
    try {
      if (isCloud && authUser) {
        const token = await getToken()
        await clearUserData(token)
      }
      window.localStorage.clear()
      toast({ message: 'All data cleared', type: 'info' })
      setTimeout(() => window.location.reload(), 1500)
    } catch {
      toast({ message: 'Could not clear data — try again', type: 'error' })
    }
  }

  const handleUpgrade = async () => {
    setPaymentLoading(true)
    await openRazorpayCheckout({
      plan: selectedPlan,
      user: { name: user.name, email: authUser?.email },
      onSuccess: ({ subscriptionId }) => {
        activatePro(subscriptionId)
        setShowPremiumModal(false)
        setPaymentLoading(false)
        toast({ message: '👑 Welcome to Sage Pro!', type: 'success', duration: 4000 })
      },
      onFailure: (msg) => {
        setPaymentLoading(false)
        if (msg !== 'Payment cancelled') toast({ message: msg || 'Payment failed', type: 'error' })
      }
    })
  }

  if (legalView === 'privacy') return <PrivacyPolicy onBack={() => setLegalView(null)} />
  if (legalView === 'terms') return <Terms onBack={() => setLegalView(null)} />

  return (
    <div className="px-4 pt-12 pb-6 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-[#3a5a3a] text-sm">Your profile</p>
          <h1 className="text-2xl font-bold text-white mt-0.5">Me</h1>
        </div>
        <button onClick={() => { setEditing(!editing); setForm({ ...user }) }}
          className="text-xs text-[#52B788] border border-[#52B788]/30 rounded-xl px-3 py-1.5 hover:bg-[#52B788]/10 transition-colors">
          {editing ? 'Cancel' : 'Edit'}
        </button>
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-4 mb-5">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#52B788] to-[#2d6a4f] flex items-center justify-center shadow-lg shadow-[#52B788]/20 relative">
          <span className="text-black font-bold text-2xl">{user.name?.[0]?.toUpperCase() || '?'}</span>
          {isPro && (
            <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#F0B429] flex items-center justify-center">
              <span className="text-[9px]">👑</span>
            </div>
          )}
        </div>
        <div>
          {editing
            ? <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                className="bg-[#111a11] border border-[#1e3a1e] focus:border-[#52B788]/40 rounded-xl px-3 py-1.5 text-white text-lg font-bold focus:outline-none w-40" />
            : <p className="text-xl font-bold text-white">{user.name}</p>
          }
          <div className="flex items-center gap-2 mt-1">
            <span>{GOAL_ICONS[user.goal] || '🌿'}</span>
            <p className="text-[#3a5a3a] text-xs">{GOAL_LABELS[user.goal] || 'Healthy living'}</p>
          </div>
          {isPro && <p className="text-[#F0B429] text-[10px] mt-0.5 font-medium">Sage Pro ✓</p>}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'Days Logged', val: totalDaysLogged, color: '#52B788' },
          { label: 'Meals Logged', val: totalMeals, color: '#60a0ff' },
          { label: 'Best Streak', val: `${streak}🔥`, color: '#F0B429' },
        ].map(s => (
          <div key={s.label} className="bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-3 text-center">
            <p className="text-xl font-bold" style={{ color: s.color }}>{s.val}</p>
            <p className="text-[10px] text-[#3a5a3a] mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Daily targets */}
      <div className="bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-4 mb-3">
        <p className="text-[10px] text-[#3a5a3a] uppercase tracking-widest mb-3">Daily Targets</p>
        {editing ? (
          <div className="space-y-3">
            {[
              { key: 'cal', label: 'Calories', unit: 'kcal' },
              { key: 'protein', label: 'Protein', unit: 'g' },
              { key: 'carbs', label: 'Carbs', unit: 'g' },
              { key: 'fat', label: 'Fat', unit: 'g' },
              { key: 'water', label: 'Water', unit: 'glasses' },
            ].map(f => (
              <div key={f.key} className="flex items-center justify-between">
                <span className="text-sm text-[#6a9a6a]">{f.label}</span>
                <div className="flex items-center gap-2">
                  <input type="number" value={form[f.key]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: parseInt(e.target.value) || 0 }))}
                    className="w-20 bg-[#0a1210] border border-[#1e3a1e] focus:border-[#52B788]/40 rounded-lg px-2 py-1 text-white text-sm text-right focus:outline-none" />
                  <span className="text-[#3a5a3a] text-xs w-12">{f.unit}</span>
                </div>
              </div>
            ))}
            <button onClick={saveForm} disabled={saving}
              className="w-full mt-2 bg-[#52B788] disabled:opacity-50 text-black font-semibold py-2.5 rounded-xl text-sm active:scale-95 transition-all">
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {[
              { label: 'Calories', val: `${goals.cal} kcal`, color: '#52B788' },
              { label: 'Protein', val: `${goals.protein}g`, color: '#F0B429' },
              { label: 'Carbs', val: `${goals.carbs}g`, color: '#60a0ff' },
              { label: 'Fat', val: `${goals.fat}g`, color: '#f06060' },
              { label: 'Water', val: `${goals.water} glasses`, color: '#60c0ff' },
            ].map(item => (
              <div key={item.label} className="flex justify-between">
                <span className="text-sm text-[#4a6a4a]">{item.label}</span>
                <span className="text-sm font-semibold" style={{ color: item.color }}>{item.val}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Weight */}
      <div className="bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-4 mb-3">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] text-[#3a5a3a] uppercase tracking-widest">Weight</p>
          <div className="flex items-center gap-1 bg-[#0a1210] border border-[#1e3a1e] rounded-lg p-0.5">
            {['kg', 'lbs'].map(u => (
              <button key={u} onClick={() => setUser(prev => ({ ...prev, weightUnit: u }))}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${weightUnit === u ? 'bg-[#52B788] text-black' : 'text-[#3a5a3a]'}`}>
                {u}
              </button>
            ))}
          </div>
        </div>
        {currentWeight ? (
          <div className="mb-3">
            <p className="text-2xl font-bold text-white">{currentWeight} <span className="text-sm text-[#3a5a3a]">{weightUnit}</span></p>
            {weightDiff && parseFloat(weightDiff) !== 0 && (
              <p className={`text-xs mt-0.5 ${parseFloat(weightDiff) > 0 ? 'text-[#52B788]' : 'text-[#f06060]'}`}>
                {parseFloat(weightDiff) > 0 ? `−${weightDiff} ${weightUnit} lost` : `+${Math.abs(weightDiff)} ${weightUnit} gained`}
              </p>
            )}
          </div>
        ) : (
          <p className="text-[#3a5a3a] text-sm mb-3">No weight logged yet</p>
        )}
        <div className="flex gap-2">
          <input type="number" value={weightInput} onChange={e => setWeightInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogWeight()}
            placeholder={`Log today's weight (${weightUnit})`}
            className="flex-1 bg-[#0a1210] border border-[#1e3a1e] focus:border-[#52B788]/40 rounded-xl px-3 py-2 text-white text-sm placeholder-[#2a4a2a] focus:outline-none" />
          <button onClick={handleLogWeight} disabled={!weightInput}
            className="px-4 py-2 bg-[#52B788]/20 border border-[#52B788]/30 text-[#52B788] rounded-xl text-sm font-medium disabled:opacity-30 hover:bg-[#52B788]/30 transition-colors">
            Log
          </button>
        </div>
      </div>

      {/* Premium */}
      {!isPro ? (
        <div className="bg-gradient-to-br from-[#1a1400] to-[#0f0f00] border border-[#F0B429]/20 rounded-2xl p-4 mb-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">👑</span>
            <p className="text-[#F0B429] font-semibold text-sm">Sage Pro</p>
            <span className="text-[9px] bg-[#F0B429]/20 text-[#F0B429] rounded-full px-2 py-0.5 font-medium">From ₹399/mo</span>
          </div>
          <div className="space-y-1.5 mb-3">
            {['📊 Full history & insights charts', '🗓 AI meal planning', '⚖️ Weight trend tracking', '📤 CSV export', '🧠 Advanced AI coaching'].map(f => (
              <div key={f} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#F0B429]/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-[6px] text-[#F0B429]">✓</span>
                </div>
                <p className="text-xs text-[#8a7a4a]">{f}</p>
              </div>
            ))}
          </div>
          <button onClick={() => setShowPremiumModal(true)}
            className="w-full bg-[#F0B429] hover:bg-[#d4a020] text-black font-semibold py-3 rounded-xl text-sm transition-all active:scale-95">
            Upgrade to Pro
          </button>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-[#1a1400] to-[#0f0f00] border border-[#F0B429]/20 rounded-2xl p-4 mb-3 flex items-center gap-3">
          <span className="text-2xl">👑</span>
          <div>
            <p className="text-[#F0B429] font-semibold text-sm">Sage Pro · Active</p>
            <p className="text-[#6a5a2a] text-xs">All features unlocked</p>
          </div>
        </div>
      )}

      {/* Account */}
      <div className="bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-4 mb-3">
        <p className="text-[10px] text-[#3a5a3a] uppercase tracking-widest mb-3">Account</p>
        {isCloud && authUser ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#52B788]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-sm">☁️</span>
              </div>
              <div className="min-w-0">
                <p className="text-white text-sm font-medium truncate">{authUser.email}</p>
                <p className="text-[#3a5a3a] text-xs">Synced across all devices</p>
              </div>
            </div>
            <button onClick={onSignOut}
              className="w-full border border-[#3a1a1a] text-[#f06060] text-sm py-2.5 rounded-xl hover:bg-[#3a1a1a]/30 transition-colors">
              Sign out
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3 p-3 bg-[#0d1a0d] border border-[#1e3a1e] rounded-xl">
            <span>📱</span>
            <p className="text-[#3a5a3a] text-xs">Data stored locally on this device only</p>
          </div>
        )}
      </div>

      {/* Data */}
      <div className="bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-4 mb-3">
        <p className="text-[10px] text-[#3a5a3a] uppercase tracking-widest mb-3">Your Data</p>
        <div className="space-y-1">
          <button onClick={handleExport}
            className="w-full flex items-center gap-3 py-2.5 px-1 rounded-xl hover:bg-[#1a2e1a]/40 transition-colors">
            <span className="text-base">📤</span>
            <div className="text-left">
              <p className="text-sm font-medium text-white">Export as CSV</p>
              <p className="text-[10px] text-[#3a5a3a]">{totalMeals} meals ready to download</p>
            </div>
          </button>
          <button onClick={handleClearData}
            className="w-full flex items-center gap-3 py-2.5 px-1 rounded-xl hover:bg-[#3a1a1a]/30 transition-colors">
            <span className="text-base">🗑</span>
            <div className="text-left">
              <p className="text-sm font-medium text-[#f06060]">Clear all data</p>
              <p className="text-[10px] text-[#3a5a3a]">Permanently delete history</p>
            </div>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-4 space-y-2">
        <p className="text-[#1e3a1e] text-xs">Sage v2.0 · Rewrite Labs</p>
        <div className="flex justify-center gap-4">
          <button onClick={() => setLegalView('terms')}
            className="text-[#2a4a2a] text-[10px] hover:text-[#52B788] transition-colors">
            Terms of Service
          </button>
          <span className="text-[#1a2e1a] text-[10px]">·</span>
          <button onClick={() => setLegalView('privacy')}
            className="text-[#2a4a2a] text-[10px] hover:text-[#52B788] transition-colors">
            Privacy Policy
          </button>
          <span className="text-[#1a2e1a] text-[10px]">·</span>
          <a href="mailto:rewritelabshq@gmail.com?subject=Sage%20Support"
            className="text-[#2a4a2a] text-[10px] hover:text-[#52B788] transition-colors">
            Contact Support
          </a>
        </div>
      </div>

      {/* Premium Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center p-4 fade-in"
          onClick={e => e.target === e.currentTarget && setShowPremiumModal(false)}>
          <div className="w-full max-w-sm bg-[#0f1a0f] border border-[#1e3a1e] rounded-3xl p-6">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full bg-[#F0B429]/15 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">👑</span>
              </div>
              <h2 className="text-xl font-bold text-white">Upgrade to Sage Pro</h2>
              <p className="text-[#3a5a3a] text-sm mt-1">Less than a coffee. Way more value.</p>
            </div>

            {/* Plan toggle */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {Object.values(PLANS).map(plan => (
                <button key={plan.id} onClick={() => setSelectedPlan(plan.id)}
                  className={`relative p-3 rounded-2xl border text-left transition-all ${
                    selectedPlan === plan.id
                      ? 'bg-[#F0B429]/10 border-[#F0B429]/50'
                      : 'bg-[#111a11] border-[#1e3a1e]'
                  }`}>
                  {plan.badge && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] bg-[#F0B429] text-black font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                      {plan.badge}
                    </span>
                  )}
                  <p className={`text-lg font-bold ${selectedPlan === plan.id ? 'text-[#F0B429]' : 'text-white'}`}>
                    {plan.displayPrice}
                  </p>
                  <p className="text-[10px] text-[#3a5a3a]">{plan.displayPeriod}</p>
                  <p className="text-[10px] text-[#3a5a3a] mt-0.5">{plan.description}</p>
                </button>
              ))}
            </div>

            <button onClick={handleUpgrade} disabled={paymentLoading}
              className="w-full bg-[#F0B429] hover:bg-[#d4a020] disabled:opacity-60 text-black font-bold py-4 rounded-2xl text-sm transition-all active:scale-95 mb-3">
              {paymentLoading ? 'Opening payment…' : `Pay ${PLANS[selectedPlan].displayPrice} ${PLANS[selectedPlan].displayPeriod}`}
            </button>
            <p className="text-center text-[#2a4a2a] text-[10px]">Secure payment · Cancel anytime · 7-day refund</p>
          </div>
        </div>
      )}
    </div>
  )
}
