import { useState, useEffect } from 'react'

const BUNDLE_CACHE_KEY = 'rwl_pro'
const BUNDLE_CACHE_TTL = 5 * 60 * 1000

function getBundleCached(email) {
  try {
    const d = JSON.parse(sessionStorage.getItem(BUNDLE_CACHE_KEY))
    if (d?.email === email && Date.now() - d.ts < BUNDLE_CACHE_TTL) return d
  } catch {}
  return null
}

function setBundleCached(email, isPro) {
  sessionStorage.setItem(BUNDLE_CACHE_KEY, JSON.stringify({ email, isPro, ts: Date.now() }))
}

// email comes from Clerk user.primaryEmailAddress.emailAddress
export function usePro(email) {
  const [isPro, setIsPro] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!email) { setIsPro(false); setLoading(false); return }

    async function check() {
      // 1 — individual app subscription via Razorpay
      const subId = localStorage.getItem('sage_subscription_id')
      if (subId) {
        try {
          const r = await fetch(`/api/verify-subscription?subscriptionId=${subId}`)
          const d = await r.json()
          if (d.active) { setIsPro(true); setLoading(false); return }
          else localStorage.removeItem('sage_subscription_id')
        } catch {}
      }

      // 2 — Rewrite Labs bundle
      const cached = getBundleCached(email)
      if (cached) { setIsPro(cached.isPro); setLoading(false); return }

      try {
        const r = await fetch(`https://rewritelabs.vercel.app/api/check-sub?email=${encodeURIComponent(email)}`)
        const d = await r.json()
        setIsPro(!!d.isPro)
        setBundleCached(email, !!d.isPro)
      } catch {
        setIsPro(false)
      }
      setLoading(false)
    }

    check()
  }, [email])

  const activatePro = (subscriptionId) => {
    localStorage.setItem('sage_subscription_id', subscriptionId)
    setIsPro(true)
  }

  return { isPro, loading, activatePro }
}
