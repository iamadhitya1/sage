import { useState } from 'react'
import { useToast } from '../components/Toast.jsx'

const MEAL_POOL = {
  Breakfast: [
    { food: 'Greek yogurt + granola + berries', cal: 340, protein: 22, carbs: 38, fat: 8, ingredients: ['Greek yogurt (1 cup)', 'Granola (¼ cup)', 'Mixed berries (½ cup)'], steps: 'Layer yogurt in a bowl. Top with granola and berries. Drizzle honey if desired.' },
    { food: 'Oatmeal with banana + protein powder', cal: 380, protein: 28, carbs: 52, fat: 6, ingredients: ['Rolled oats (½ cup)', 'Banana (1)', 'Protein powder (1 scoop)', 'Almond milk (1 cup)'], steps: 'Cook oats with almond milk. Slice banana on top. Stir in protein powder once cooled slightly.' },
    { food: 'Scrambled eggs + toast + avocado', cal: 420, protein: 22, carbs: 34, fat: 20, ingredients: ['Eggs (3)', 'Whole wheat bread (2 slices)', 'Avocado (½)', 'Olive oil', 'Salt, pepper'], steps: 'Whisk eggs, cook on medium heat with olive oil. Toast bread. Mash avocado with salt. Plate together.' },
    { food: 'Protein smoothie', cal: 320, protein: 32, carbs: 28, fat: 8, ingredients: ['Protein powder (1 scoop)', 'Banana (1)', 'Spinach (1 handful)', 'Almond milk (1 cup)', 'Ice'], steps: 'Blend all ingredients until smooth. Serve immediately.' },
    { food: 'Overnight oats + chia + almond butter', cal: 390, protein: 16, carbs: 48, fat: 14, ingredients: ['Rolled oats (½ cup)', 'Chia seeds (1 tbsp)', 'Almond butter (1 tbsp)', 'Almond milk (½ cup)', 'Honey'], steps: 'Mix oats, chia, and milk in a jar. Refrigerate overnight. Top with almond butter and honey.' },
    { food: 'Whole wheat pancakes + berries', cal: 360, protein: 14, carbs: 58, fat: 9, ingredients: ['Whole wheat flour (½ cup)', 'Egg (1)', 'Milk (½ cup)', 'Mixed berries', 'Maple syrup (1 tsp)'], steps: 'Mix batter. Cook on non-stick pan over medium heat. Top with berries and a drizzle of maple syrup.' },
  ],
  Lunch: [
    { food: 'Grilled chicken + quinoa + greens', cal: 520, protein: 46, carbs: 42, fat: 12, ingredients: ['Chicken breast (150g)', 'Quinoa (½ cup)', 'Mixed greens (2 cups)', 'Olive oil', 'Lemon juice'], steps: 'Grill chicken 6 min each side. Cook quinoa per packet. Toss greens with oil and lemon. Plate together.' },
    { food: 'Turkey wrap + side salad', cal: 490, protein: 38, carbs: 52, fat: 14, ingredients: ['Whole wheat wrap', 'Turkey breast (100g)', 'Lettuce', 'Tomato', 'Mustard', 'Mixed greens'], steps: 'Layer turkey, lettuce, tomato and mustard in wrap. Roll tightly. Serve with a simple green salad.' },
    { food: 'Burrito bowl with chicken', cal: 620, protein: 42, carbs: 68, fat: 18, ingredients: ['Chicken breast (150g)', 'Brown rice (½ cup)', 'Black beans (¼ cup)', 'Corn', 'Salsa', 'Greek yogurt (as sour cream)'], steps: 'Season and grill chicken. Layer rice, beans, corn in bowl. Top with chicken, salsa, and yogurt.' },
    { food: 'Chicken salad + whole grain bread', cal: 480, protein: 40, carbs: 42, fat: 14, ingredients: ['Chicken breast (150g)', 'Greek yogurt (2 tbsp)', 'Celery (1 stalk)', 'Whole grain bread (2 slices)', 'Mustard', 'Herbs'], steps: 'Shred cooked chicken. Mix with yogurt, celery, mustard and herbs. Serve on toasted bread.' },
    { food: 'Tuna sandwich + vegetable soup', cal: 510, protein: 36, carbs: 48, fat: 12, ingredients: ['Canned tuna (1 can)', 'Whole grain bread (2 slices)', 'Greek yogurt (1 tbsp)', 'Mixed vegetables', 'Low-sodium broth'], steps: 'Mix tuna with yogurt. Assemble sandwich. Heat vegetables in broth for quick soup.' },
    { food: 'Salmon + brown rice bowl', cal: 540, protein: 44, carbs: 46, fat: 16, ingredients: ['Salmon fillet (150g)', 'Brown rice (½ cup)', 'Edamame (¼ cup)', 'Soy sauce', 'Sesame seeds'], steps: 'Season and bake salmon at 200°C for 12 min. Serve over rice with edamame. Drizzle soy sauce.' },
  ],
  Snack: [
    { food: 'Almonds + apple', cal: 210, protein: 6, carbs: 26, fat: 14, ingredients: ['Almonds (28g / 23 nuts)', 'Apple (1 medium)'], steps: 'No prep needed. Pair together for a balanced snack of healthy fats, protein, and natural sugar.' },
    { food: 'Protein bar', cal: 220, protein: 20, carbs: 24, fat: 8, ingredients: ['Your favourite protein bar (1)'], steps: 'Read the label. Choose bars with ≥15g protein and <20g sugar. Great pre or post workout.' },
    { food: 'Greek yogurt', cal: 130, protein: 14, carbs: 10, fat: 3, ingredients: ['Plain Greek yogurt (¾ cup)'], steps: 'Choose full-fat or 2% for better satiety. Add a pinch of cinnamon if desired.' },
    { food: 'Cottage cheese + pineapple', cal: 180, protein: 18, carbs: 16, fat: 4, ingredients: ['Cottage cheese (½ cup)', 'Pineapple chunks (½ cup)'], steps: 'Mix together in a bowl. High protein, naturally sweet — great post-workout snack.' },
    { food: 'Hard boiled eggs (2)', cal: 140, protein: 12, carbs: 1, fat: 10, ingredients: ['Eggs (2)', 'Salt, pepper', 'Hot sauce (optional)'], steps: 'Boil eggs for 10 min. Cool in ice water. Peel and season. Prep in bulk for the week.' },
    { food: 'Rice cakes + peanut butter', cal: 190, protein: 7, carbs: 24, fat: 8, ingredients: ['Rice cakes (2)', 'Peanut butter (1 tbsp)'], steps: 'Spread peanut butter on rice cakes. Simple, satisfying, shelf-stable snack.' },
  ],
  Dinner: [
    { food: 'Salmon + roasted veg + rice', cal: 580, protein: 44, carbs: 48, fat: 18, ingredients: ['Salmon fillet (180g)', 'Brown rice (½ cup)', 'Broccoli', 'Bell pepper', 'Olive oil', 'Garlic'], steps: 'Roast veg at 200°C for 20 min. Season and pan-sear salmon 4 min each side. Serve over rice.' },
    { food: 'Steak + sweet potato + broccoli', cal: 620, protein: 52, carbs: 42, fat: 20, ingredients: ['Lean steak (180g)', 'Sweet potato (1 medium)', 'Broccoli (2 cups)', 'Olive oil', 'Garlic', 'Rosemary'], steps: 'Roast sweet potato 35 min. Steam broccoli. Rest steak 5 min after cooking to keep juicy.' },
    { food: 'Shrimp stir-fry + brown rice', cal: 490, protein: 38, carbs: 48, fat: 12, ingredients: ['Shrimp (200g)', 'Brown rice (½ cup)', 'Mixed vegetables', 'Soy sauce', 'Sesame oil', 'Ginger'], steps: 'Stir-fry shrimp 3 min. Add vegetables and sauce. Serve over rice. Ready in 15 minutes.' },
    { food: 'Lean ground beef pasta', cal: 580, protein: 48, carbs: 52, fat: 14, ingredients: ['Lean ground beef (150g)', 'Whole wheat pasta (80g)', 'Tomato passata', 'Garlic', 'Onion', 'Italian herbs'], steps: 'Brown beef with onion and garlic. Add passata and herbs, simmer 15 min. Toss with al dente pasta.' },
    { food: 'Grilled chicken + roasted potatoes', cal: 550, protein: 46, carbs: 46, fat: 12, ingredients: ['Chicken breast (180g)', 'Baby potatoes (200g)', 'Olive oil', 'Rosemary', 'Garlic', 'Lemon'], steps: 'Roast potatoes with oil and rosemary at 200°C for 25 min. Grill chicken and rest 5 min before slicing.' },
    { food: 'Baked cod + quinoa + spinach', cal: 480, protein: 48, carbs: 38, fat: 10, ingredients: ['Cod fillet (200g)', 'Quinoa (½ cup)', 'Spinach (2 cups)', 'Lemon', 'Garlic', 'Olive oil'], steps: 'Bake cod with lemon and garlic at 180°C for 15 min. Cook quinoa. Wilt spinach in pan. Plate all together.' },
  ],
}

function generatePlan() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const plan = {}
  days.forEach(day => {
    plan[day] = Object.entries(MEAL_POOL).map(([mealType, options]) => ({
      meal: mealType,
      ...options[Math.floor(Math.random() * options.length)]
    }))
  })
  return plan
}

function generateGroceryList(plan) {
  const allIngredients = Object.values(plan).flat().flatMap(m => m.ingredients || [])
  const grouped = {
    '🥩 Protein': [],
    '🥦 Vegetables': [],
    '🌾 Grains & Carbs': [],
    '🫙 Dairy & Eggs': [],
    '🫒 Pantry': [],
  }
  const proteinKeywords = ['chicken', 'beef', 'salmon', 'tuna', 'shrimp', 'steak', 'turkey', 'cod', 'egg', 'protein powder']
  const vegKeywords = ['broccoli', 'spinach', 'greens', 'lettuce', 'tomato', 'pepper', 'vegetable', 'celery', 'corn', 'edamame', 'pineapple', 'berries', 'banana', 'apple', 'avocado', 'sweet potato', 'potato', 'onion', 'garlic', 'ginger']
  const grainKeywords = ['oats', 'quinoa', 'rice', 'bread', 'pasta', 'wrap', 'flour', 'rice cake']
  const dairyKeywords = ['yogurt', 'cottage cheese', 'milk', 'egg']

  const seen = new Set()
  allIngredients.forEach(ing => {
    const lower = ing.toLowerCase()
    if (seen.has(lower.split('(')[0].trim())) return
    seen.add(lower.split('(')[0].trim())

    if (proteinKeywords.some(k => lower.includes(k))) grouped['🥩 Protein'].push(ing)
    else if (vegKeywords.some(k => lower.includes(k))) grouped['🥦 Vegetables'].push(ing)
    else if (grainKeywords.some(k => lower.includes(k))) grouped['🌾 Grains & Carbs'].push(ing)
    else if (dairyKeywords.some(k => lower.includes(k))) grouped['🫙 Dairy & Eggs'].push(ing)
    else grouped['🫒 Pantry'].push(ing)
  })

  return grouped
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function ProGate({ onNav }) {
  return (
    <div className="px-4 pt-12 pb-6 fade-in">
      <div className="mb-5">
        <p className="text-[#3a5a3a] text-sm">AI Generated</p>
        <h1 className="text-2xl font-bold text-white mt-0.5">Meal Plan</h1>
      </div>

      <div className="flex flex-col items-center text-center pt-8 pb-6">
        <div className="w-16 h-16 rounded-full bg-[#F0B429]/15 flex items-center justify-center mb-4">
          <span className="text-3xl">🗓</span>
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Meal planning is a Pro feature</h2>
        <p className="text-[#4a6a4a] text-sm leading-relaxed mb-6 max-w-[260px]">
          Get a personalised 7-day meal plan with recipes, grocery lists, and one-tap logging.
        </p>

        <div className="w-full bg-[#111a11] border border-[#1e3a1e] rounded-2xl p-4 mb-6 text-left space-y-2">
          {['🗓 Full 7-day AI meal plan', '📋 Recipe cards for every meal', '🛒 Auto-generated grocery list', '+ Log meals to today with one tap', '↔ Swap meals you don\'t like'].map(f => (
            <div key={f} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F0B429]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[6px] text-[#F0B429]">✓</span>
              </div>
              <p className="text-xs text-[#8a7a4a]">{f}</p>
            </div>
          ))}
        </div>

        <button onClick={() => onNav('profile')}
          className="w-full bg-[#F0B429] hover:bg-[#d4a020] text-black font-bold py-4 rounded-2xl text-sm transition-all active:scale-95">
          👑 Upgrade to Pro — from ₹399/mo
        </button>
        <p className="text-[#2a4a2a] text-[10px] mt-2">Cancel anytime · 7-day refund</p>
      </div>
    </div>
  )
}

export default function Plan({ goals, user, isPremium, onAddMeal, onNav }) {
  const toast = useToast()
  const today = DAYS[new Date().getDay() - 1] || 'Mon'
  const [plan, setPlan] = useState(() => generatePlan())
  const [selectedDay, setSelectedDay] = useState(today)
  const [recipeTarget, setRecipeTarget] = useState(null)
  const [showGrocery, setShowGrocery] = useState(false)
  const [loggedMeals, setLoggedMeals] = useState(new Set())

  if (!isPremium) return <ProGate onNav={onNav} />

  const dayMeals = plan[selectedDay] || []
  const dayTotal = dayMeals.reduce((a, m) => ({ cal: a.cal + m.cal, protein: a.protein + m.protein }), { cal: 0, protein: 0 })

  const handleRegenerate = () => {
    setPlan(generatePlan())
    setLoggedMeals(new Set())
    toast({ message: 'New meal plan generated 🌿', type: 'success' })
  }

  const handleLogNow = (meal, index) => {
    const mealKey = `${selectedDay}-${index}`
    if (loggedMeals.has(mealKey)) {
      toast({ message: 'Already logged!', type: 'info' })
      return
    }
    onAddMeal({
      name: meal.food,
      cal: meal.cal,
      protein: meal.protein,
      carbs: meal.carbs || 0,
      fat: meal.fat || 0,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    })
    setLoggedMeals(prev => new Set([...prev, mealKey]))
    toast({ message: `${meal.meal} logged to today ✓`, type: 'success' })
  }

  const handleSwap = (dayKey, mealIndex, currentMeal) => {
    const mealType = currentMeal.meal
    const alternatives = MEAL_POOL[mealType].filter(m => m.food !== currentMeal.food)
    const newMeal = alternatives[Math.floor(Math.random() * alternatives.length)]
    setPlan(prev => {
      const updated = { ...prev }
      updated[dayKey] = [...prev[dayKey]]
      updated[dayKey][mealIndex] = { meal: mealType, ...newMeal }
      return updated
    })
    toast({ message: `${mealType} swapped ✓`, type: 'success' })
  }

  const groceryList = generateGroceryList(plan)

  return (
    <div className="px-4 pt-12 pb-6 fade-in">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-[#3a5a3a] text-sm">AI Generated</p>
          <h1 className="text-2xl font-bold text-white mt-0.5">Meal Plan</h1>
        </div>
        <button onClick={handleRegenerate}
          className="text-xs text-[#52B788] border border-[#52B788]/30 rounded-xl px-3 py-1.5 hover:bg-[#52B788]/10 transition-colors flex items-center gap-1.5">
          <span>↺</span> Regenerate
        </button>
      </div>

      {/* Sage banner */}
      <div className="bg-gradient-to-r from-[#0d1a10] to-[#0f2318] border border-[#1a3020] rounded-2xl p-3 mb-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#52B788]/20 flex items-center justify-center flex-shrink-0">
          <span>🌿</span>
        </div>
        <div>
          <p className="text-white text-xs font-medium">Tailored to {user?.name || 'your'} goals</p>
          <p className="text-[#3a5a3a] text-[10px]">{goals.cal} kcal · {goals.protein}g protein target</p>
        </div>
      </div>

      {/* Day selector */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 no-scrollbar">
        {DAYS.map(day => (
          <button key={day} onClick={() => setSelectedDay(day)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
              selectedDay === day ? 'bg-[#52B788] text-black' : 'bg-[#111a11] border border-[#1e3a1e] text-[#3a5a3a] hover:text-[#52B788]'
            }`}>
            {day}
          </button>
        ))}
      </div>

      {/* Day summary */}
      <div className="flex gap-2 mb-4">
        {[
          { label: 'Calories', val: dayTotal.cal, color: '#52B788' },
          { label: 'Protein', val: `${dayTotal.protein}g`, color: '#F0B429' },
          { label: 'vs Goal', val: `${dayTotal.cal > goals.cal ? '+' : ''}${dayTotal.cal - goals.cal}`, color: dayTotal.cal > goals.cal ? '#f06060' : '#52B788' },
        ].map(s => (
          <div key={s.label} className="flex-1 bg-[#111a11] border border-[#1e3a1e] rounded-xl p-2.5 text-center">
            <p className="text-sm font-bold" style={{ color: s.color }}>{s.val}</p>
            <p className="text-[9px] text-[#3a5a3a] mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Meals */}
      <div className="space-y-3 mb-5">
        {dayMeals.map((item, i) => {
          const isLogged = loggedMeals.has(`${selectedDay}-${i}`)
          return (
            <div key={i} className={`bg-[#111a11] border rounded-2xl p-4 transition-all ${isLogged ? 'border-[#52B788]/30' : 'border-[#1e3a1e]'}`}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] text-[#52B788] uppercase tracking-widest font-semibold">{item.meal}</span>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[#52B788] font-medium">{item.cal} kcal</span>
                  <span className="text-[#F0B429]">{item.protein}g pro</span>
                  {isLogged && <span className="text-[#52B788] text-[10px] bg-[#52B788]/10 px-1.5 py-0.5 rounded-full">Logged ✓</span>}
                </div>
              </div>
              <p className="text-sm text-white font-medium mb-3">{item.food}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleSwap(selectedDay, i, item)}
                  className="text-[10px] text-[#3a5a3a] border border-[#1e3a1e] rounded-lg px-2.5 py-1.5 hover:text-[#52B788] hover:border-[#52B788]/30 transition-colors active:scale-95">
                  ↔ Swap
                </button>
                <button
                  onClick={() => handleLogNow(item, i)}
                  disabled={isLogged}
                  className={`text-[10px] border rounded-lg px-2.5 py-1.5 transition-colors active:scale-95 ${
                    isLogged
                      ? 'text-[#52B788]/40 border-[#52B788]/10 cursor-default'
                      : 'text-[#3a5a3a] border-[#1e3a1e] hover:text-[#52B788] hover:border-[#52B788]/30'
                  }`}>
                  {isLogged ? '✓ Logged' : '+ Log now'}
                </button>
                <button
                  onClick={() => setRecipeTarget(item)}
                  className="text-[10px] text-[#3a5a3a] border border-[#1e3a1e] rounded-lg px-2.5 py-1.5 hover:text-[#52B788] hover:border-[#52B788]/30 transition-colors active:scale-95">
                  📋 Recipe
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Grocery list CTA */}
      <button
        onClick={() => setShowGrocery(true)}
        className="w-full border border-[#1e3a1e] hover:border-[#52B788]/40 hover:bg-[#52B788]/5 text-[#52B788] font-medium py-4 rounded-2xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 text-sm">
        🛒 Generate grocery list
      </button>

      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}`}</style>

      {/* Recipe Modal */}
      {recipeTarget && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center p-4 fade-in"
          onClick={e => e.target === e.currentTarget && setRecipeTarget(null)}>
          <div className="w-full max-w-sm bg-[#0f1a0f] border border-[#1e3a1e] rounded-3xl p-5 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] text-[#52B788] uppercase tracking-widest">{recipeTarget.meal}</p>
                <h2 className="text-base font-bold text-white mt-0.5">{recipeTarget.food}</h2>
              </div>
              <button onClick={() => setRecipeTarget(null)} className="w-7 h-7 rounded-full bg-[#1a2e1a] text-[#3a5a3a] flex items-center justify-center text-sm">✕</button>
            </div>

            <div className="flex gap-2 mb-4">
              {[
                { label: 'Cal', val: recipeTarget.cal, color: '#52B788' },
                { label: 'Protein', val: `${recipeTarget.protein}g`, color: '#F0B429' },
                { label: 'Carbs', val: `${recipeTarget.carbs || '—'}g`, color: '#60a0ff' },
                { label: 'Fat', val: `${recipeTarget.fat || '—'}g`, color: '#f06060' },
              ].map(m => (
                <div key={m.label} className="flex-1 bg-[#111a11] rounded-xl p-2 text-center">
                  <p className="text-xs font-bold" style={{ color: m.color }}>{m.val}</p>
                  <p className="text-[9px] text-[#3a5a3a]">{m.label}</p>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-[#3a5a3a] uppercase tracking-widest mb-2">Ingredients</p>
            <div className="space-y-1.5 mb-4">
              {(recipeTarget.ingredients || []).map((ing, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#52B788] flex-shrink-0" />
                  <p className="text-sm text-[#8db88d]">{ing}</p>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-[#3a5a3a] uppercase tracking-widest mb-2">How to make it</p>
            <p className="text-sm text-[#8db88d] leading-relaxed">{recipeTarget.steps}</p>

            <button
              onClick={() => { handleLogNow(recipeTarget, dayMeals.indexOf(recipeTarget)); setRecipeTarget(null) }}
              className="w-full mt-4 bg-[#52B788] text-black font-semibold py-3 rounded-xl text-sm active:scale-95 transition-all">
              + Log this meal
            </button>
          </div>
        </div>
      )}

      {/* Grocery List Modal */}
      {showGrocery && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center p-4 fade-in"
          onClick={e => e.target === e.currentTarget && setShowGrocery(false)}>
          <div className="w-full max-w-sm bg-[#0f1a0f] border border-[#1e3a1e] rounded-3xl p-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-white">Grocery List</h2>
                <p className="text-[#3a5a3a] text-xs mt-0.5">Full week · all meals</p>
              </div>
              <button onClick={() => setShowGrocery(false)} className="w-7 h-7 rounded-full bg-[#1a2e1a] text-[#3a5a3a] flex items-center justify-center text-sm">✕</button>
            </div>

            <div className="space-y-4">
              {Object.entries(groceryList).map(([category, items]) =>
                items.length > 0 ? (
                  <div key={category}>
                    <p className="text-xs font-semibold text-white mb-2">{category}</p>
                    <div className="space-y-1.5">
                      {[...new Set(items)].map((item, i) => (
                        <div key={i} className="flex items-center gap-2.5 bg-[#111a11] rounded-xl px-3 py-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#52B788] flex-shrink-0" />
                          <p className="text-sm text-[#8db88d]">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null
              )}
            </div>

            <button onClick={() => setShowGrocery(false)}
              className="w-full mt-5 border border-[#1e3a1e] text-[#3a5a3a] py-3 rounded-xl text-sm hover:text-[#52B788] transition-colors">
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
