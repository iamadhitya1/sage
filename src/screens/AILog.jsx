import { useState, useRef, useEffect } from 'react'

const FOOD_DB = {
  'oatmeal': { cal: 310, protein: 11, carbs: 54, fat: 6, name: 'Oatmeal with banana' },
  'banana': { cal: 105, protein: 1, carbs: 27, fat: 0, name: 'Banana' },
  'apple': { cal: 95, protein: 0, carbs: 25, fat: 0, name: 'Apple' },
  'eggs': { cal: 220, protein: 18, carbs: 1, fat: 16, name: 'Scrambled eggs (3)' },
  'egg': { cal: 78, protein: 6, carbs: 1, fat: 5, name: 'Egg' },
  'chicken': { cal: 460, protein: 48, carbs: 32, fat: 10, name: 'Chicken breast + rice' },
  'salad': { cal: 180, protein: 8, carbs: 14, fat: 10, name: 'Mixed salad' },
  'burger': { cal: 650, protein: 35, carbs: 48, fat: 32, name: 'Cheeseburger' },
  'pizza': { cal: 580, protein: 22, carbs: 68, fat: 22, name: 'Pizza (2 slices)' },
  'burrito': { cal: 620, protein: 38, carbs: 70, fat: 18, name: 'Burrito bowl with chicken' },
  'smoothie': { cal: 280, protein: 12, carbs: 45, fat: 6, name: 'Protein smoothie' },
  'yogurt': { cal: 210, protein: 18, carbs: 24, fat: 6, name: 'Greek yogurt with berries' },
  'almonds': { cal: 160, protein: 6, carbs: 6, fat: 14, name: 'Handful of almonds' },
  'pasta': { cal: 520, protein: 18, carbs: 82, fat: 12, name: 'Pasta with marinara' },
  'salmon': { cal: 410, protein: 46, carbs: 0, fat: 22, name: 'Grilled salmon' },
  'steak': { cal: 500, protein: 52, carbs: 0, fat: 30, name: 'Steak (6oz)' },
  'coffee': { cal: 60, protein: 2, carbs: 8, fat: 2, name: 'Coffee with oat milk' },
  'protein bar': { cal: 220, protein: 20, carbs: 24, fat: 8, name: 'Protein bar' },
  'rice': { cal: 240, protein: 5, carbs: 52, fat: 1, name: 'Brown rice (1 cup)' },
  'toast': { cal: 180, protein: 6, carbs: 34, fat: 3, name: 'Whole wheat toast (2 slices)' },
  'avocado': { cal: 230, protein: 3, carbs: 12, fat: 21, name: 'Avocado' },
  'shake': { cal: 300, protein: 30, carbs: 28, fat: 8, name: 'Protein shake' },
  'wrap': { cal: 480, protein: 32, carbs: 52, fat: 14, name: 'Chicken wrap' },
  'soup': { cal: 220, protein: 12, carbs: 28, fat: 6, name: 'Vegetable soup' },
  'sandwich': { cal: 440, protein: 26, carbs: 48, fat: 16, name: 'Turkey sandwich' },
  'sushi': { cal: 350, protein: 20, carbs: 52, fat: 8, name: 'Sushi (6 pieces)' },
  'taco': { cal: 480, protein: 28, carbs: 44, fat: 18, name: 'Tacos (2)' },
  'dosa': { cal: 340, protein: 8, carbs: 58, fat: 9, name: 'Masala dosa' },
  'dal': { cal: 280, protein: 16, carbs: 42, fat: 5, name: 'Dal with rice' },
  'chapati': { cal: 120, protein: 4, carbs: 22, fat: 2, name: 'Chapati (1)' },
  'roti': { cal: 120, protein: 4, carbs: 22, fat: 2, name: 'Roti (1)' },
  'idli': { cal: 80, protein: 3, carbs: 16, fat: 0, name: 'Idli (1)' },
  'paneer': { cal: 360, protein: 24, carbs: 8, fat: 26, name: 'Paneer curry' },
  'biryani': { cal: 620, protein: 32, carbs: 78, fat: 18, name: 'Chicken biryani' },
  'granola': { cal: 290, protein: 8, carbs: 44, fat: 10, name: 'Granola with milk' },
  'cereal': { cal: 200, protein: 6, carbs: 40, fat: 3, name: 'Cereal with milk' },
}

const QUICK_OPTIONS = [
  { label: 'Coffee ☕', query: 'coffee' },
  { label: 'Greek yogurt 🫙', query: 'yogurt' },
  { label: 'Chicken + rice 🍗', query: 'chicken and rice' },
  { label: 'Protein bar 💪', query: 'protein bar' },
  { label: 'Salad 🥗', query: 'salad' },
  { label: 'Eggs 🍳', query: 'scrambled eggs' },
]

function detectFoodFallback(text) {
  const lower = text.toLowerCase()
  for (const [key, data] of Object.entries(FOOD_DB)) {
    if (lower.includes(key)) return data
  }
  return {
    cal: Math.floor(Math.random() * 250) + 180,
    protein: Math.floor(Math.random() * 20) + 8,
    carbs: Math.floor(Math.random() * 35) + 15,
    fat: Math.floor(Math.random() * 12) + 4,
    name: text.charAt(0).toUpperCase() + text.slice(1),
  }
}

async function parseFood(text) {
  try {
    const res = await fetch('/api/parse-food', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })
    if (!res.ok) throw new Error('API error')
    const data = await res.json()
    if (!data.cal) throw new Error('Invalid response')
    return data
  } catch {
    return detectFoodFallback(text)
  }
}

function getMealTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function AILog({ onAddMeal, onNav, user }) {
  const [messages, setMessages] = useState([
    { from: 'sage', text: `What did you eat? Just tell me naturally — I'll handle the macros.` }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showVoice, setShowVoice] = useState(false)
  const [voiceActive, setVoiceActive] = useState(false)
  const [voiceError, setVoiceError] = useState(false)
  const [showBarcode, setShowBarcode] = useState(false)
  const recognitionRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const handleSend = async (text) => {
    if (!text.trim()) return
    setMessages(prev => [...prev, { from: 'user', text: text.trim() }])
    setInput('')
    setLoading(true)

    const food = await parseFood(text.trim())
    const meal = { ...food, time: getMealTime() }

    setMessages(prev => [...prev, { from: 'sage', text: `Logged ✓`, meal }])
    onAddMeal(meal)
    setLoading(false)

    await new Promise(r => setTimeout(r, 400))
    const followUps = [
      `That's ${meal.cal} kcal and ${meal.protein}g protein. Anything else to add?`,
      `Logged! You're building a solid day. Want to add anything else?`,
      `Got it — ${meal.name} added. Keep it going${user?.name ? `, ${user.name}` : ''}!`,
    ]
    setMessages(prev => [...prev, { from: 'sage', text: followUps[Math.floor(Math.random() * followUps.length)] }])
  }

  const handleVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) {
      setShowVoice(true)
      setVoiceActive(false)
      setVoiceError(true)
      setTimeout(() => { setShowVoice(false); setVoiceError(false) }, 2500)
      return
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop()
      return
    }

    const recognition = new SR()
    recognition.lang = 'en-IN'
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognitionRef.current = recognition

    setShowVoice(true)
    setVoiceActive(true)
    setVoiceError(false)

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      recognitionRef.current = null
      setShowVoice(false)
      setVoiceActive(false)
      handleSend(transcript)
    }

    recognition.onerror = () => {
      recognitionRef.current = null
      setShowVoice(false)
      setVoiceActive(false)
    }

    recognition.onend = () => {
      recognitionRef.current = null
      setShowVoice(false)
      setVoiceActive(false)
    }

    try {
      recognition.start()
    } catch {
      recognitionRef.current = null
      setShowVoice(false)
      setVoiceActive(false)
    }
  }

  const handleBarcode = () => {
    setShowBarcode(true)
    setTimeout(() => setShowBarcode(false), 2500)
  }

  return (
    <div className="flex flex-col h-screen fade-in bg-[#0a0f0a]">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 border-b border-[#1a2e1a]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#52B788] to-[#2d6a4f] flex items-center justify-center shadow-md shadow-[#52B788]/20">
              <span className="text-black font-bold text-sm">S</span>
            </div>
            <div>
              <h1 className="text-base font-bold text-white">Sage AI</h1>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#52B788] animate-pulse" />
                <span className="text-[#52B788] text-[10px]">Nutrition Coach · online</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleBarcode} className="w-8 h-8 rounded-xl bg-[#111a11] border border-[#1e3a1e] flex items-center justify-center text-[#3a5a3a] hover:text-[#52B788] hover:border-[#52B788]/30 transition-colors">
              <span className="text-sm">▦</span>
            </button>
            <button onClick={handleVoice} className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-colors ${voiceActive ? 'bg-[#52B788]/20 border-[#52B788]/50 text-[#52B788]' : 'bg-[#111a11] border-[#1e3a1e] text-[#3a5a3a] hover:text-[#52B788] hover:border-[#52B788]/30'}`}>
              <span className="text-sm">🎙</span>
            </button>
          </div>
        </div>
      </div>

      {/* Barcode overlay */}
      {showBarcode && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4 fade-in">
          <div className="w-48 h-48 border-2 border-[#52B788] rounded-2xl flex items-center justify-center relative">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#52B788] rounded-tl-xl" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#52B788] rounded-tr-xl" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#52B788] rounded-bl-xl" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#52B788] rounded-br-xl" />
            <div className="w-full h-0.5 bg-[#52B788]/60 animate-ping" />
          </div>
          <p className="text-[#52B788] text-sm animate-pulse">Scanning barcode…</p>
        </div>
      )}

      {/* Voice overlay */}
      {showVoice && (
        <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center gap-6 fade-in">
          <div className={`w-24 h-24 rounded-full border-2 flex items-center justify-center ${voiceActive ? 'border-[#52B788]' : 'border-[#3a5a3a]'}`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${voiceActive ? 'bg-[#52B788]/20 animate-pulse' : 'bg-[#1a2e1a]'}`}>
              <span className="text-3xl">🎙</span>
            </div>
          </div>
          <div className="text-center">
            {voiceError ? (
              <>
                <p className="text-white font-semibold">Voice not available</p>
                <p className="text-[#3a5a3a] text-sm mt-1">Use your keyboard to log meals</p>
              </>
            ) : (
              <>
                <p className="text-white font-semibold">{voiceActive ? 'Listening…' : 'Processing…'}</p>
                <p className="text-[#3a5a3a] text-sm mt-1">Just speak naturally</p>
              </>
            )}
          </div>
          {voiceActive && (
            <div className="flex items-center gap-1 h-8">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="w-1 bg-[#52B788] rounded-full"
                  style={{ height: `${Math.random() * 28 + 4}px`, animation: `bounce ${0.3 + Math.random() * 0.4}s ease-in-out infinite alternate` }} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'} fade-in`}>
            {msg.from === 'sage' && (
              <div className="w-7 h-7 rounded-full bg-[#52B788]/15 border border-[#52B788]/20 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                <span className="text-[10px]">🌿</span>
              </div>
            )}
            <div className="max-w-[80%] space-y-2">
              <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                msg.from === 'user'
                  ? 'bg-[#52B788]/10 border border-[#52B788]/15 text-[#a0d0a0] rounded-br-sm'
                  : 'bg-[#111a11] border border-[#1e3a1e] text-[#8db88d] rounded-bl-sm'
              }`}>
                {msg.text}
              </div>
              {msg.meal && (
                <div className="bg-[#0d1a10] border border-[#1a3020] rounded-2xl p-3">
                  <p className="text-xs font-semibold text-[#52B788] uppercase tracking-wide mb-2">{msg.meal.name}</p>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: 'Cal', val: msg.meal.cal, color: '#52B788' },
                      { label: 'Protein', val: `${msg.meal.protein}g`, color: '#F0B429' },
                      { label: 'Carbs', val: `${msg.meal.carbs}g`, color: '#60a0ff' },
                      { label: 'Fat', val: `${msg.meal.fat}g`, color: '#f06060' },
                    ].map(m => (
                      <div key={m.label} className="text-center bg-[#0a1210] rounded-xl py-1.5">
                        <p className="text-xs font-bold" style={{ color: m.color }}>{m.val}</p>
                        <p className="text-[9px] text-[#2a4a2a]">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start fade-in">
            <div className="w-7 h-7 rounded-full bg-[#52B788]/15 border border-[#52B788]/20 flex items-center justify-center mr-2 flex-shrink-0">
              <span className="text-[10px]">🌿</span>
            </div>
            <div className="bg-[#111a11] border border-[#1e3a1e] rounded-2xl rounded-bl-sm px-4 py-3.5">
              <div className="flex gap-1.5">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#52B788]"
                    style={{ animation: `bounce 0.8s ease-in-out ${i * 0.15}s infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Quick options */}
      <div className="px-4 pt-2">
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {QUICK_OPTIONS.map(opt => (
            <button key={opt.label} onClick={() => handleSend(opt.query)}
              className="flex-shrink-0 px-3 py-1.5 rounded-full bg-[#111a11] border border-[#1e3a1e] text-[#4a7a4a] text-xs hover:border-[#52B788]/30 hover:text-[#52B788] transition-colors">
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="px-4 py-3 pb-24">
        <div className="flex gap-2 items-end">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend(input)}
            placeholder="I had a burrito bowl for lunch…"
            className="flex-1 bg-[#111a11] border border-[#1e3a1e] focus:border-[#52B788]/40 rounded-2xl px-4 py-3 text-sm text-white placeholder-[#2a3a2a] focus:outline-none transition-colors"
          />
          <button onClick={() => handleSend(input)} disabled={!input.trim() || loading}
            className="w-11 h-11 rounded-2xl bg-[#52B788] hover:bg-[#3da070] disabled:opacity-30 flex items-center justify-center transition-all active:scale-95 shadow-md shadow-[#52B788]/20">
            <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes bounce { 0%,100%{transform:translateY(0);opacity:.5} 50%{transform:translateY(-4px);opacity:1} }
        .no-scrollbar::-webkit-scrollbar{display:none}
      `}</style>
    </div>
  )
}
