const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || ''

export const PLANS = {
  monthly: {
    id: 'monthly',
    label: 'Pro Monthly',
    price: 399,
    currency: 'INR',
    description: 'Billed monthly',
    displayPrice: '$3.99',
    displayPeriod: '/mo',
  },
  yearly: {
    id: 'yearly',
    label: 'Pro Yearly',
    price: 2999,
    currency: 'INR',
    description: 'Billed yearly — save 37%',
    displayPrice: '$29.99',
    displayPeriod: '/year',
    badge: 'Best value',
  },
}

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true)
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export async function openRazorpayCheckout({ plan, user, onSuccess, onFailure }) {
  const loaded = await loadRazorpayScript()
  if (!loaded) { onFailure?.('Could not load payment gateway. Please try again.'); return }

  if (!RAZORPAY_KEY_ID) {
    console.warn('Razorpay key not set — simulating payment')
    setTimeout(() => onSuccess?.({ subscriptionId: 'dev_sub_' + Date.now() }), 1500)
    return
  }

  // Create subscription server-side
  let subscriptionId
  try {
    const res = await fetch(`/api/create-subscription?plan=${plan}`)
    const data = await res.json()
    if (!res.ok || !data.subscriptionId) throw new Error(data.error || 'Failed')
    subscriptionId = data.subscriptionId
  } catch (e) {
    onFailure?.(e.message || 'Could not create subscription')
    return
  }

  const options = {
    key: RAZORPAY_KEY_ID,
    subscription_id: subscriptionId,
    name: 'Sage',
    description: PLANS[plan].label,
    image: '/logo.svg',
    prefill: { name: user?.name || '', email: user?.email || '' },
    theme: { color: '#52B788' },
    handler: async (response) => {
      try {
        const verifyRes = await fetch('/api/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_subscription_id: response.razorpay_subscription_id,
            razorpay_signature: response.razorpay_signature,
          }),
        })
        const verifyData = await verifyRes.json()
        if (!verifyData.valid) { onFailure?.('Payment verification failed'); return }
        onSuccess?.({ subscriptionId: verifyData.subscriptionId, plan })
      } catch {
        onFailure?.('Payment verification failed')
      }
    },
    modal: { ondismiss: () => onFailure?.('Payment cancelled') },
  }

  const rzp = new window.Razorpay(options)
  rzp.open()
}
