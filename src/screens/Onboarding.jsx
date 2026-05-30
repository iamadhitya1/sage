import { useState } from 'react'

const GOALS = [
  { id: 'lose', label: 'Lose weight', icon: '🔥', cal: 1700, protein: 140, carbs: 160, fat: 55 },
  { id: 'maintain', label: 'Stay healthy', icon: '⚖️', cal: 2100, protein: 140, carbs: 220, fat: 65 },
  { id: 'gain', label: 'Build muscle', icon: '💪', cal: 2600, protein: 190, carbs: 280, fat: 75 },
  { id: 'performance', label: 'Performance', icon: '⚡', cal: 2800, protein: 200, carbs: 320, fat: 70 },
]

export default function Onboarding({ onFinish }) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [selectedGoal, setSelectedGoal] = useState('maintain')
  const [weight, setWeight] = useState('')

  const STEPS = [
    { type: 'intro' },
    { type: 'name' },
    { type: 'goal' },
    { type: 'weight' },
    { type: 'ready' },
  ]

  const handleFinish = () => {
    const goal = GOALS.find(g => g.id === selectedGoal)
    onFinish({
      name: name || 'Friend',
      goal: selectedGoal,
      cal: goal.cal,
      protein: goal.protein,
      carbs: goal.carbs,
      fat: goal.fat,
      water: 8,
      weight: weight ? parseFloat(weight) : null,
    })
  }

  const canAdvance = () => {
    if (step === 1) return name.trim().length > 0
    return true
  }

  return (
    <div className="min-h-screen bg-[#0a0f0a] flex flex-col items-center justify-between px-7 py-14">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#52B788] to-[#2d6a4f] flex items-center justify-center shadow-lg shadow-[#52B788]/20">
          <span className="text-black font-bold text-sm">S</span>
        </div>
        <span className="text-[#52B788] font-semibold tracking-widest text-sm uppercase">Sage</span>
      </div>

      {/* Step content */}
      <div className="w-full max-w-xs fade-in" key={step}>
        {step === 0 && (
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-28 h-28 rounded-full bg-[#52B788]/10 ring-pulse absolute inset-0" />
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#52B788]/30 to-[#2d6a4f]/30 border border-[#52B788]/20 flex items-center justify-center relative backdrop-blur-sm">
                  <span className="text-5xl">🌿</span>
                </div>
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white leading-tight mb-3">Meet Sage.</h1>
            <p className="text-[#52B788] text-lg font-medium mb-3">Your AI nutrition coach.</p>
            <p className="text-[#4a6a4a] text-sm leading-relaxed">
              Log food by talking. Get insights that actually make sense. No more tapping through menus.
            </p>
          </div>
        )}

        {step === 1 && (
          <div>
            <p className="text-[#3a5a3a] text-sm mb-2">Let's personalize this</p>
            <h1 className="text-3xl font-bold text-white mb-8">What's your name?</h1>
            <input
              autoFocus
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && name.trim() && setStep(2)}
              placeholder="Your first name"
              className="w-full bg-[#111a11] border border-[#1e3a1e] focus:border-[#52B788]/50 rounded-2xl px-5 py-4 text-white text-lg placeholder-[#2a4a2a] focus:outline-none transition-colors"
            />
            <p className="text-[#2a4a2a] text-xs mt-3 text-center">Only stored on your device</p>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="text-[#3a5a3a] text-sm mb-2">Hey {name} 👋</p>
            <h1 className="text-3xl font-bold text-white mb-6">What's your goal?</h1>
            <div className="space-y-3">
              {GOALS.map(g => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGoal(g.id)}
                  className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl border transition-all duration-200 ${
                    selectedGoal === g.id
                      ? 'bg-[#52B788]/10 border-[#52B788]/40 text-white'
                      : 'bg-[#111a11] border-[#1e3a1e] text-[#6a9a6a]'
                  }`}
                >
                  <span className="text-2xl">{g.icon}</span>
                  <div className="text-left flex-1">
                    <p className="font-semibold">{g.label}</p>
                    <p className="text-xs opacity-60">{g.cal} kcal · {g.protein}g protein</p>
                  </div>
                  {selectedGoal === g.id && (
                    <div className="w-5 h-5 rounded-full bg-[#52B788] flex items-center justify-center">
                      <span className="text-black text-[10px]">✓</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <p className="text-[#3a5a3a] text-sm mb-2">Optional</p>
            <h1 className="text-3xl font-bold text-white mb-2">Current weight?</h1>
            <p className="text-[#4a6a4a] text-sm mb-8">Tracks your progress over time. You can skip this.</p>
            <div className="relative">
              <input
                autoFocus
                type="number"
                value={weight}
                onChange={e => setWeight(e.target.value)}
                placeholder="e.g. 175"
                className="w-full bg-[#111a11] border border-[#1e3a1e] focus:border-[#52B788]/50 rounded-2xl px-5 py-4 text-white text-lg placeholder-[#2a4a2a] focus:outline-none transition-colors pr-16"
              />
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[#3a5a3a] text-sm">lbs</span>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 rounded-full bg-[#52B788]/20 border border-[#52B788]/30 flex items-center justify-center">
                <span className="text-4xl">✓</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-3">You're all set, {name}!</h1>
            <p className="text-[#4a6a4a] text-sm leading-relaxed mb-6">
              Your plan is personalized. Start by telling Sage what you ate today — just talk naturally.
            </p>
            <div className="bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-4 text-left space-y-2">
              {[
                { label: 'Daily calories', val: `${GOALS.find(g => g.id === selectedGoal)?.cal} kcal` },
                { label: 'Protein goal', val: `${GOALS.find(g => g.id === selectedGoal)?.protein}g` },
                { label: 'Water goal', val: '8 glasses' },
              ].map(item => (
                <div key={item.label} className="flex justify-between">
                  <span className="text-[#3a5a3a] text-sm">{item.label}</span>
                  <span className="text-[#52B788] text-sm font-semibold">{item.val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Nav */}
      <div className="w-full max-w-xs space-y-3">
        <div className="flex justify-center gap-1.5">
          {STEPS.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === step ? 'w-6 bg-[#52B788]' : i < step ? 'w-3 bg-[#2d6a4f]' : 'w-1.5 bg-[#1e3a1e]'}`} />
          ))}
        </div>

        <button
          onClick={() => step < STEPS.length - 1 ? setStep(step + 1) : handleFinish()}
          disabled={!canAdvance()}
          className="w-full bg-[#52B788] hover:bg-[#3da070] disabled:opacity-40 text-black font-semibold py-4 rounded-2xl transition-all duration-200 active:scale-95"
        >
          {step === STEPS.length - 1 ? "Let's eat 🌿" : step === 3 && !weight ? 'Skip' : 'Continue'}
        </button>

        {step > 0 && (
          <button onClick={() => setStep(step - 1)} className="w-full text-[#2a4a2a] text-sm py-2">
            Back
          </button>
        )}
      </div>
    </div>
  )
}
