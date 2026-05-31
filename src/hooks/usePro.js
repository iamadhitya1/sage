import { useState, useEffect } from 'react'

const STORAGE_KEY = 'sage_subscription_id'

export function usePro(userId) {
  const [isPro, setIsPro] = useState(false)
  const [loading, setLoading] = useState(true)

  const storageKey = userId ? `${STORAGE_KEY}_${userId}` : STORAGE_KEY

  useEffect(() => {
    const subscriptionId = localStorage.getItem(storageKey)
    if (!subscriptionId) { setLoading(false); return }

    fetch(`/api/verify-subscription?subscriptionId=${subscriptionId}`)
      .then(r => r.json())
      .then(data => { setIsPro(!!data.active) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [storageKey])

  const activatePro = (subscriptionId) => {
    localStorage.setItem(storageKey, subscriptionId)
    setIsPro(true)
  }

  return { isPro, loading, activatePro }
}
