export default function Terms({ onBack }) {
  return (
    <div className="min-h-screen bg-[#0a0f0a] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-12 pb-4 border-b border-[#1a2e1a]">
        <button onClick={onBack}
          className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#111a11] border border-[#1e3a1e] text-[#52B788] text-sm">
          ←
        </button>
        <h1 className="text-white font-bold text-lg">Terms of Service</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6 text-sm leading-relaxed">
        <p className="text-[#4a6a4a] text-xs">Last updated: June 2025 · Rewrite Labs</p>

        {[
          {
            title: '1. Acceptance',
            body: `By using Sage, you agree to these Terms of Service. If you do not agree, please do not use the app. We may update these terms from time to time — continued use after changes constitutes acceptance.`,
          },
          {
            title: '2. Use of the App',
            body: `Sage is a personal nutrition tracking tool. You may use it for personal, non-commercial purposes. You agree not to misuse the app, attempt to reverse-engineer it, or use it in any way that violates applicable laws.`,
          },
          {
            title: '3. Health Disclaimer',
            body: `Sage is not a medical application. The nutrition data, macro targets, and AI-generated content are for informational purposes only and do not constitute medical advice. Always consult a qualified healthcare professional before making significant dietary changes.`,
          },
          {
            title: '4. Subscriptions & Payments',
            body: `Sage Pro is a recurring subscription billed monthly (₹399) or yearly (₹2,999) via Razorpay. Subscriptions renew automatically. You may cancel at any time through the Razorpay customer portal. Refunds are available within 7 days of purchase — contact us at rewritelabshq@gmail.com.`,
          },
          {
            title: '5. Intellectual Property',
            body: `All content, branding, and code in Sage are owned by Rewrite Labs. You may not copy, reproduce, or distribute any part of the app without written permission.`,
          },
          {
            title: '6. User Content',
            body: `You own the data you enter into Sage. By using the app, you grant Rewrite Labs a limited license to process that data to provide the service. We do not claim ownership of your health data.`,
          },
          {
            title: '7. Limitation of Liability',
            body: `Sage is provided "as is" without warranties of any kind. Rewrite Labs is not liable for any direct, indirect, or consequential damages arising from your use of the app, including reliance on nutritional information or AI-generated content.`,
          },
          {
            title: '8. Termination',
            body: `We reserve the right to suspend or terminate access to Sage for violations of these terms. You may stop using the app at any time.`,
          },
          {
            title: '9. Governing Law',
            body: `These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in India.`,
          },
          {
            title: '10. Contact',
            body: `Questions about these terms? Reach us at: rewritelabshq@gmail.com`,
          },
        ].map(section => (
          <div key={section.title}>
            <h2 className="text-white font-semibold mb-2">{section.title}</h2>
            <p className="text-[#4a6a4a]">{section.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
