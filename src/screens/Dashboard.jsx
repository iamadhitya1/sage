import { useState } from 'react'

const MacroRing = ({ value, goal, color, label, unit }) => {
  const pct = Math.min((value / goal) * 100, 100)
  const r = 28, circ = 2 * Math.PI * r
  const offset = circ - (pct / 100) * circ
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-16 h-16">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 72 72">
          <circle cx="36" cy="36" r={r} fill="none" stroke="#1a2e1a" strokeWidth="6" />
          <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="6"
            strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
            className="transition-all duration-700" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-semibold text-white">{Math.round(pct)}%</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-xs font-medium" style={{ color }}>{value}{unit}</p>
        <p className="text-[10px] text-[#3a5a3a]">{label}</p>
      </div>
    </div>
  )
}

const TODAY = new Date().toISOString().split('T')[0]

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  const today = new Date(TODAY + 'T12:00:00')
  const diff = Math.round((today - d) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function shiftDate(dateStr, days) {
  const d = new Date(dateStr + 'T12:00:00')
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}

export default function Dashboard({ meals, totals, goals, onNav, streak, water, onAddWater, onRemoveWater, history, viewDate, setViewDate, onDeleteMeal, user }) {
  const [deleteId, setDeleteId] = useState(null)
  const calPct = Math.min((totals.cal / goals.cal) * 100, 100)
  const remaining = goals.cal - totals.cal
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const isToday = viewDate === TODAY
  const canGoForward = viewDate < TODAY

  const insights = [
    remaining > 0
      ? { icon: '⚡', text: `${remaining} calories left today`, color: '#F0B429' }
      : { icon: '🎉', text: "You've hit your calorie goal!", color: '#52B788' },
    { icon: '💧', text: `${water}/${goals.water} glasses of water`, color: '#60a0ff' },
    streak > 0
      ? { icon: '🔥', text: `${streak}-day streak — keep it going!`, color: '#f06060' }
      : { icon: '🌱', text: 'Start logging to build your streak', color: '#52B788' },
  ]

  return (
    <div className="px-4 pt-12 pb-6 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-[#3a5a3a] text-sm">{greeting}{user?.name ? `, ${user.name}` : ''}</p>
          <h1 className="text-2xl font-bold text-white mt-0.5">Dashboard</h1>
        </div>
        <button onClick={() => onNav('profile')} className="w-9 h-9 rounded-full bg-gradient-to-br from-[#52B788] to-[#2d6a4f] flex items-center justify-center shadow-lg shadow-[#52B788]/20">
          <span className="text-black font-bold text-sm">{user?.name?.[0]?.toUpperCase() || 'A'}</span>
        </button>
      </div>

      {/* Day navigator */}
      <div className="flex items-center justify-between mb-4 bg-[#111a11] border border-[#1e3a1e] rounded-2xl px-4 py-2.5">
        <button onClick={() => setViewDate(shiftDate(viewDate, -1))} className="text-[#52B788] p-1">‹</button>
        <div className="text-center">
          <p className="text-white font-semibold text-sm">{formatDate(viewDate)}</p>
          {!isToday && <p className="text-[#3a5a3a] text-[10px]">{viewDate}</p>}
        </div>
        <button onClick={() => canGoForward && setViewDate(shiftDate(viewDate, 1))} className={`p-1 transition-opacity ${canGoForward ? 'text-[#52B788]' : 'text-[#1e3a1e] opacity-30'}`}>›</button>
      </div>

      {/* Calorie Hero */}
      <div className="bg-gradient-to-br from-[#111a11] to-[#0d150d] border border-[#1e3a1e] rounded-3xl p-5 mb-3">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[#3a5a3a] text-[10px] uppercase tracking-widest mb-1">Calories</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-white">{totals.cal.toLocaleString()}</span>
              <span className="text-[#2a4a2a] text-sm">/ {goals.cal.toLocaleString()}</span>
            </div>
            <p className={`text-sm mt-1 font-medium ${remaining > 0 ? 'text-[#52B788]' : 'text-[#F0B429]'}`}>
              {remaining > 0 ? `${remaining} remaining` : `${Math.abs(remaining)} over`}
            </p>
          </div>
          <div className="relative w-20 h-20">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" fill="none" stroke="#1a2e1a" strokeWidth="7" />
              <circle cx="40" cy="40" r="34" fill="none"
                stroke={remaining >= 0 ? '#52B788' : '#F0B429'} strokeWidth="7"
                strokeDasharray={2 * Math.PI * 34}
                strokeDashoffset={2 * Math.PI * 34 - (calPct / 100) * 2 * Math.PI * 34}
                strokeLinecap="round" className="transition-all duration-700" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-white">{Math.round(calPct)}%</span>
            </div>
          </div>
        </div>
        <div className="h-1.5 bg-[#1a2e1a] rounded-full overflow-hidden mb-5">
          <div className="h-full rounded-full transition-all duration-700"
            style={{ width: `${calPct}%`, background: remaining >= 0 ? '#52B788' : '#F0B429' }} />
        </div>
        <div className="flex justify-between">
          <MacroRing value={totals.protein} goal={goals.protein} color="#F0B429" label="Protein" unit="g" />
          <MacroRing value={totals.carbs} goal={goals.carbs} color="#60a0ff" label="Carbs" unit="g" />
          <MacroRing value={totals.fat} goal={goals.fat} color="#f06060" label="Fat" unit="g" />
        </div>
      </div>

      {/* Water Tracker */}
      <div className="bg-[#0d1520] border border-[#1a2a3a] rounded-2xl p-4 mb-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">💧</span>
            <div>
              <p className="text-white text-sm font-semibold">Water</p>
              <p className="text-[#3a5a7a] text-xs">{water}/{goals.water} glasses</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onRemoveWater} className="w-7 h-7 rounded-full border border-[#1a3a5a] text-[#3a6a9a] hover:border-[#3a6a9a] transition-colors flex items-center justify-center">
              <span className="text-sm leading-none">−</span>
            </button>
            <button onClick={onAddWater} className="w-7 h-7 rounded-full bg-[#1a4a7a]/30 border border-[#3a6a9a]/40 text-[#60a0ff] hover:bg-[#1a4a7a]/50 transition-colors flex items-center justify-center">
              <span className="text-sm leading-none">+</span>
            </button>
          </div>
        </div>
        <div className="flex gap-1.5">
          {Array.from({ length: goals.water }).map((_, i) => (
            <div key={i} className={`flex-1 h-2 rounded-full transition-all duration-300 ${i < water ? 'bg-[#60a0ff]' : 'bg-[#1a2a3a]'}`} />
          ))}
        </div>
      </div>

      {/* Sage Coach */}
      <div className="bg-[#0d1a10] border border-[#1a3020] rounded-2xl p-4 mb-3">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-5 h-5 rounded-full bg-[#52B788] flex items-center justify-center">
            <span className="text-black text-[9px] font-bold">S</span>
          </div>
          <span className="text-[#52B788] text-xs font-semibold tracking-wide uppercase">Sage Coach</span>
        </div>
        <div className="space-y-2">
          {insights.map((ins, i) => (
            <div key={i} className="flex items-center gap-2.5">
              <span className="text-base">{ins.icon}</span>
              <p className="text-sm text-[#8db88d]">{ins.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Meals */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold text-[#3a5a3a] uppercase tracking-widest">
            {isToday ? 'Logged Today' : formatDate(viewDate)}
          </h2>
          {isToday && <button onClick={() => onNav('log')} className="text-[#52B788] text-xs">+ Add</button>}
        </div>
        {meals.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-[#1e3a1e] rounded-2xl">
            <p className="text-[#2a4a2a] text-sm">Nothing logged yet</p>
            {isToday && <button onClick={() => onNav('log')} className="text-[#52B788] text-xs mt-2">Tell Sage what you ate →</button>}
          </div>
        ) : (
          <div className="space-y-2">
            {meals.map((meal) => (
              <div key={meal.id}
                className={`bg-[#111a11] border rounded-2xl px-4 py-3 flex items-center justify-between transition-all duration-200 ${deleteId === meal.id ? 'border-[#5a1a1a]' : 'border-[#1e3a1e]'}`}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{meal.name}</p>
                  <div className="flex gap-2 mt-0.5">
                    <p className="text-xs text-[#3a5a3a]">{meal.time}</p>
                    <span className="text-[#1e3a1e]">·</span>
                    <p className="text-xs text-[#3a5a7a]">{meal.protein}g pro</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#52B788]">{meal.cal}</p>
                    <p className="text-[10px] text-[#2a4a2a]">kcal</p>
                  </div>
                  {isToday && (
                    <button
                      onClick={() => deleteId === meal.id ? (onDeleteMeal(meal.id), setDeleteId(null)) : setDeleteId(meal.id)}
                      className={`text-xs w-6 h-6 rounded-full flex items-center justify-center transition-all ${deleteId === meal.id ? 'bg-[#5a1a1a] text-[#f06060]' : 'text-[#2a4a2a] hover:text-[#f06060]'}`}
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isToday && (
        <button onClick={() => onNav('log')}
          className="w-full bg-[#52B788] hover:bg-[#3da070] text-black font-semibold py-4 rounded-2xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-[#52B788]/20">
          <span className="text-base">✦</span>
          Log with AI
        </button>
      )}
    </div>
  )
}
