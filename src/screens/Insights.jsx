import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line } from 'recharts'

function getLast7Days(history, goals) {
  return Array.from({ length: 7 }).map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const key = d.toISOString().split('T')[0]
    const meals = history[key] || []
    const cal = meals.reduce((a, m) => a + m.cal, 0)
    const protein = meals.reduce((a, m) => a + m.protein, 0)
    return {
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      cal,
      protein,
      onTarget: cal > 0 && cal <= goals.cal + 100,
    }
  })
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111a11] border border-[#1e3a1e] rounded-xl px-3 py-2">
        <p className="text-[#52B788] text-xs font-semibold">{label}</p>
        <p className="text-white text-sm font-bold">{payload[0].value || 0} kcal</p>
      </div>
    )
  }
  return null
}

function ProLock({ onNav }) {
  return (
    <div className="relative rounded-3xl overflow-hidden mb-3">
      {/* Blurred background teaser */}
      <div className="blur-sm pointer-events-none select-none bg-[#111a11] border border-[#1e3a1e] rounded-3xl p-4 h-40 flex items-end">
        <div className="w-full h-20 bg-gradient-to-t from-[#52B788]/10 to-transparent rounded-xl" />
      </div>
      {/* Lock overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#0a0f0a]/70 backdrop-blur-[1px] rounded-3xl">
        <div className="w-9 h-9 rounded-full bg-[#F0B429]/15 flex items-center justify-center">
          <span className="text-lg">👑</span>
        </div>
        <p className="text-white text-sm font-semibold">Pro feature</p>
        <button onClick={() => onNav('profile')}
          className="text-[10px] bg-[#F0B429] text-black font-bold px-3 py-1.5 rounded-full mt-1 hover:bg-[#d4a020] transition-colors active:scale-95">
          Upgrade to Pro
        </button>
      </div>
    </div>
  )
}

export default function Insights({ history, totals, goals, streak, weights, isPremium, onNav, user }) {
  const weekData = getLast7Days(history, goals)
  const avgCal = Math.round(weekData.filter(d => d.cal > 0).reduce((a, d) => a + d.cal, 0) / Math.max(weekData.filter(d => d.cal > 0).length, 1))
  const avgProtein = Math.round(weekData.filter(d => d.protein > 0).reduce((a, d) => a + d.protein, 0) / Math.max(weekData.filter(d => d.protein > 0).length, 1))
  const daysOnTarget = weekData.filter(d => d.onTarget).length
  const daysLogged = weekData.filter(d => d.cal > 0).length

  const weightEntries = Object.entries(weights).sort().slice(-14).map(([date, w]) => ({
    day: new Date(date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    weight: w
  }))

  const patterns = [
    ...(avgCal < goals.cal ? [{ icon: '📉', text: `Avg ${avgCal} kcal — slightly under goal`, good: true }] : [{ icon: '📈', text: `Avg ${avgCal} kcal — right on target`, good: true }]),
    ...(avgProtein >= goals.protein * 0.85 ? [{ icon: '💪', text: `Protein on point — avg ${avgProtein}g`, good: true }] : [{ icon: '⚠️', text: `Protein low — avg ${avgProtein}g vs ${goals.protein}g goal`, good: false }]),
    ...(daysLogged < 5 ? [{ icon: '📅', text: `Only logged ${daysLogged}/7 days this week`, good: false }] : [{ icon: '✅', text: `Logged ${daysLogged}/7 days — great consistency`, good: true }]),
    { icon: '🔥', text: streak > 0 ? `${streak}-day streak — keep it alive` : 'Log today to start a streak', good: streak > 0 },
  ]

  return (
    <div className="px-4 pt-12 pb-6 fade-in">
      <div className="mb-5">
        <p className="text-[#3a5a3a] text-sm">This week</p>
        <h1 className="text-2xl font-bold text-white mt-0.5">Insights</h1>
      </div>

      {/* Stats — always visible */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'Streak', val: streak > 0 ? `${streak}🔥` : '0', color: '#F0B429' },
          { label: 'On Target', val: `${daysOnTarget}/7`, color: '#52B788' },
          { label: 'Avg Cal', val: avgCal > 0 ? avgCal.toLocaleString() : '—', color: '#60a0ff' },
        ].map(stat => (
          <div key={stat.label} className="bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-3 text-center">
            <p className="text-xl font-bold" style={{ color: stat.color }}>{stat.val}</p>
            <p className="text-[10px] text-[#3a5a3a] mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Calorie chart — Pro only */}
      {isPremium ? (
        <div className="bg-[#111a11] border border-[#1e3a1e] rounded-3xl p-4 mb-3">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[10px] text-[#3a5a3a] uppercase tracking-widest">7-Day Calories</p>
              <p className="text-white font-semibold text-sm mt-0.5">{avgCal > 0 ? `Avg ${avgCal.toLocaleString()} kcal` : 'Start logging to see trends'}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#52B788]" />
              <span className="text-[10px] text-[#3a5a3a]">Goal: {goals.cal.toLocaleString()}</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={110}>
            <AreaChart data={weekData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#52B788" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#52B788" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#3a5a3a', fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#3a5a3a', fontSize: 9 }} axisLine={false} tickLine={false} domain={[0, goals.cal + 400]} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="cal" stroke="#52B788" strokeWidth={2}
                fill="url(#calGrad)" dot={{ fill: '#52B788', r: 3, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <ProLock onNav={onNav} />
      )}

      {/* Macro bars — Pro only */}
      {isPremium ? (
        <div className="bg-[#111a11] border border-[#1e3a1e] rounded-3xl p-4 mb-3">
          <p className="text-[10px] text-[#3a5a3a] uppercase tracking-widest mb-3">Today's Macros</p>
          <div className="space-y-3">
            {[
              { label: 'Protein', val: totals.protein, goal: goals.protein, color: '#F0B429' },
              { label: 'Carbs', val: totals.carbs, goal: goals.carbs, color: '#60a0ff' },
              { label: 'Fat', val: totals.fat, goal: goals.fat, color: '#f06060' },
            ].map(m => {
              const pct = Math.min((m.val / m.goal) * 100, 100)
              return (
                <div key={m.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span style={{ color: m.color }}>{m.label}</span>
                    <span className="text-[#2a4a2a]">{m.val}g / {m.goal}g</span>
                  </div>
                  <div className="h-1.5 bg-[#1a2e1a] rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: m.color }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ) : null}

      {/* Weight chart — Pro only */}
      {isPremium && weightEntries.length > 1 && (
        <div className="bg-[#111a11] border border-[#1e3a1e] rounded-3xl p-4 mb-3">
          <p className="text-[10px] text-[#3a5a3a] uppercase tracking-widest mb-1">Weight Trend</p>
          <p className="text-white font-semibold text-sm mb-3">{weightEntries[weightEntries.length - 1].weight} {user?.weightUnit || 'kg'}</p>
          <ResponsiveContainer width="100%" height={80}>
            <LineChart data={weightEntries} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <XAxis dataKey="day" tick={{ fill: '#3a5a3a', fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#3a5a3a', fontSize: 9 }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
              <Line type="monotone" dataKey="weight" stroke="#F0B429" strokeWidth={2} dot={{ fill: '#F0B429', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* AI Patterns — Pro only */}
      {isPremium ? (
        <div>
          <p className="text-[10px] text-[#3a5a3a] uppercase tracking-widest mb-3">Sage Spotted</p>
          <div className="space-y-2">
            {patterns.map((p, i) => (
              <div key={i} className={`bg-[#111a11] border rounded-2xl px-4 py-3 flex items-start gap-3 ${p.good ? 'border-[#1e3a1e]' : 'border-[#3a1a1a]'}`}>
                <span className="text-base mt-0.5">{p.icon}</span>
                <p className="text-sm text-[#8db88d]">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-[#1a1400] to-[#0f0f00] border border-[#F0B429]/20 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">👑</span>
            <p className="text-[#F0B429] font-semibold text-sm">Unlock full insights</p>
          </div>
          <div className="space-y-1.5 mb-3">
            {['📊 7-day calorie chart', '📉 Macro breakdown bars', '⚖️ Weight trend graph', '🧠 AI pattern detection'].map(f => (
              <div key={f} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#F0B429]/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-[6px] text-[#F0B429]">✓</span>
                </div>
                <p className="text-xs text-[#8a7a4a]">{f}</p>
              </div>
            ))}
          </div>
          <button onClick={() => onNav('profile')}
            className="w-full bg-[#F0B429] hover:bg-[#d4a020] text-black font-semibold py-2.5 rounded-xl text-sm transition-all active:scale-95">
            Upgrade to Pro
          </button>
        </div>
      )}
    </div>
  )
}
