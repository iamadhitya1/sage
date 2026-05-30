export default function PremiumGate({ onUpgrade }) {
  return (
    <div className="bg-gradient-to-br from-[#1a1400] to-[#0f0f00] border border-[#F0B429]/20 rounded-2xl p-5 text-center">
      <div className="w-10 h-10 rounded-full bg-[#F0B429]/15 flex items-center justify-center mx-auto mb-3">
        <span className="text-xl">👑</span>
      </div>
      <p className="text-white font-semibold mb-1">Sage Pro feature</p>
      <p className="text-[#6a5a2a] text-xs mb-4 leading-relaxed">
        Unlock full history, AI insights, meal planning and weight tracking for less than a coffee a month.
      </p>
      <button onClick={onUpgrade}
        className="w-full bg-[#F0B429] hover:bg-[#d4a020] text-black font-semibold py-3 rounded-xl text-sm transition-all active:scale-95">
        Upgrade to Pro — $3.99/mo
      </button>
    </div>
  )
}
