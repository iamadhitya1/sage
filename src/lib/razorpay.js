// Razorpay config — fill these in from your Razorpay dashboard
const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || ''

// Pricing
export const PLANS = {
  monthly: {
    id: 'monthly',
    label: 'Pro Monthly',
    price: 399,        // ₹399/mo (~$4.99)
    currency: 'INR',
    description: 'Billed monthly',
    displayPrice: '$3.99',
    displayPeriod: '/mo',
  },
  yearly: {
    id: 'yearly',
    label: 'Pro Yearly',
    price: 2999,       // ₹2999/year (~$36) — saves 37%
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
    // Dev mode — simulate payment
    console.warn('Razorpay key not set — simulating payment')
    setTimeout(() => onSuccess?.({ paymentId: 'dev_' + Date.now() }), 1500)
    return
  }

  const selectedPlan = PLANS[plan]
  const options = {
    key: RAZORPAY_KEY_ID,
    amount: selectedPlan.price * 100, // paise
    currency: selectedPlan.currency,
    name: 'Sage',
    description: selectedPlan.label,
    image: '/icon-192.png',
    prefill: {
      name: user?.name || '',
      email: user?.email || '',
    },
    theme: { color: '#52B788' },
    handler: (response) => {
      onSuccess?.({
        paymentId: response.razorpay_payment_id,
        plan,
      })
    },
    modal: {
      ondismiss: () => onFailure?.('Payment cancelled'),
    },
  }

  const rzp = new window.Razorpay(options)
  rzp.open()
}
