import { useState } from 'react'

const MEAL_PLAN = {
  Mon: [
    { meal: 'Breakfast', food: 'Greek yogurt + granola + berries', cal: 340, protein: 22 },
    { meal: 'Lunch', food: 'Grilled chicken + quinoa + greens', cal: 520, protein: 46 },
    { meal: 'Snack', food: 'Almonds + apple', cal: 210, protein: 6 },
    { meal: 'Dinner', food: 'Salmon + roasted veg + rice', cal: 580, protein: 44 },
  ],
  Tue: [
    { meal: 'Breakfast', food: 'Oatmeal with banana + protein powder', cal: 380, protein: 28 },
    { meal: 'Lunch', food: 'Turkey wrap + side salad', cal: 490, protein: 38 },
    { meal: 'Snack', food: 'Protein bar', cal: 220, protein: 20 },
    { meal: 'Dinner', food: 'Steak + sweet potato + broccoli', cal: 620, protein: 52 },
  ],
  Wed: [
    { meal: 'Breakfast', food: 'Scrambled eggs (3) + toast + avocado', cal: 420, protein: 22 },
    { meal: 'Lunch', food: 'Burrito bowl with chicken', cal: 620, protein: 42 },
    { meal: 'Snack', food: 'Greek yogurt', cal: 130, protein: 14 },
    { meal: 'Dinner', food: 'Shrimp stir-fry + brown rice', cal: 490, protein: 38 },
  ],
  Thu: [
    { meal: 'Breakfast', food: 'Protein smoothie', cal: 320, protein: 32 },
    { meal: 'Lunch', food: 'Chicken salad + whole grain bread', cal: 480, protein: 40 },
    { meal: 'Snack', food: 'Cottage cheese + pineapple', cal: 180, protein: 18 },
    { meal: 'Dinner', food: 'Lean ground beef pasta', cal: 580, protein: 48 },
  ],
  Fri: [
    { meal: 'Breakfast', food: 'Overnight oats + chia + almond butter', cal: 390, protein: 16 },
    { meal: 'Lunch', food: 'Tuna sandwich + vegetable soup', cal: 510, protein: 36 },
    { meal: 'Snack', food: 'Hard boiled eggs (2)', cal: 140, protein: 12 },
    { meal: 'Dinner', food: 'Grilled chicken + roasted potatoes', cal: 550, protein: 46 },
  ],
}

const DAYS = Object.keys(MEAL_PLAN)

export default function Plan({ goals }) {
  const today = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][new Date().getDay() - 1] || 'Mon'
  const [selectedDay, setSelectedDay] = useState(today)

  const dayMeals = MEAL_PLAN[selectedDay] || MEAL_PLAN['Mon']
  const dayTotal = dayMeals.reduce((a, m) => ({ cal: a.cal + m.cal, protein: a.protein + m.protein }), { cal: 0, protein: 0 })

  return (
    <div className="px-5 pt-12 pb-6 fade-in">
      <div className="mb-6">
        <p className="text-[#3a5a3a] text-sm">AI Generated</p>
        <h1 className="text-2xl font-bold text-white mt-0.5">Meal Plan</h1>
      </div>

      {/* Sage banner */}
      <div className="bg-gradient-to-r from-[#0d1a10] to-[#0f2318] border border-[#1a3020] rounded-2xl p-4 mb-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#52B788]/20 flex items-center justify-center flex-shrink-0">
          <span className="text-xl">🌿</span>
        </div>
        <div>
          <p className="text-white text-sm font-medium">Tailored to your goals</p>
          <p className="text-[#3a5a3a] text-xs mt-0.5">
            {goals.cal} kcal · {goals.protein}g protein target
          </p>
        </div>
        <button className="ml-auto text-[#52B788] text-xs border border-[#52B788]/30 rounded-xl px-3 py-1.5 hover:bg-[#52B788]/10 transition-colors">
          Regenerate
        </button>
      </div>

      {/* Day selector */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 no-scrollbar">
        {DAYS.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              selectedDay === day
                ? 'bg-[#52B788] text-black'
                : 'bg-[#111a11] border border-[#1e3a1e] text-[#3a5a3a] hover:text-[#52B788]'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Day summary */}
      <div className="flex gap-3 mb-4">
        {[
          { label: 'Total Cal', val: dayTotal.cal, color: '#52B788' },
          { label: 'Protein', val: `${dayTotal.protein}g`, color: '#F0B429' },
          { label: 'vs Goal', val: `${dayTotal.cal > goals.cal ? '+' : '-'}${Math.abs(dayTotal.cal - goals.cal)}`, color: dayTotal.cal > goals.cal ? '#f06060' : '#52B788' },
        ].map(s => (
          <div key={s.label} className="flex-1 bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-3 text-center">
            <p className="text-base font-bold" style={{ color: s.color }}>{s.val}</p>
            <p className="text-[9px] text-[#3a5a3a] mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Meals */}
      <div className="space-y-3">
        {dayMeals.map((item, i) => (
          <div key={i} className="bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-[#52B788] uppercase tracking-widest font-semibold">{item.meal}</span>
              <div className="flex gap-3 text-xs text-[#3a5a3a]">
                <span className="text-[#52B788] font-medium">{item.cal} kcal</span>
                <span className="text-[#F0B429]">{item.protein}g pro</span>
              </div>
            </div>
            <p className="text-sm text-white font-medium">{item.food}</p>
            <div className="flex gap-2 mt-3">
              <button className="text-[10px] text-[#3a5a3a] border border-[#1e3a1e] rounded-lg px-2.5 py-1 hover:text-[#52B788] hover:border-[#52B788]/30 transition-colors">
                Swap
              </button>
              <button className="text-[10px] text-[#3a5a3a] border border-[#1e3a1e] rounded-lg px-2.5 py-1 hover:text-[#52B788] hover:border-[#52B788]/30 transition-colors">
                Log now
              </button>
              <button className="text-[10px] text-[#3a5a3a] border border-[#1e3a1e] rounded-lg px-2.5 py-1 hover:text-[#52B788] hover:border-[#52B788]/30 transition-colors">
                Recipe
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Grocery list CTA */}
      <button className="w-full mt-5 border border-[#1e3a1e] hover:border-[#52B788]/40 text-[#52B788] font-medium py-4 rounded-2xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 text-sm">
        <span>🛒</span>
        Generate grocery list
      </button>

      <style>{`.no-scrollbar::-webkit-scrollbar { display: none; }`}</style>
    </div>
  )
}
