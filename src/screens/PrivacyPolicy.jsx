export default function PrivacyPolicy({ onBack }) {
  return (
    <div className="min-h-screen bg-[#0a0f0a] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-12 pb-4 border-b border-[#1a2e1a]">
        <button onClick={onBack}
          className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#111a11] border border-[#1e3a1e] text-[#52B788] text-sm">
          ←
        </button>
        <h1 className="text-white font-bold text-lg">Privacy Policy</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6 text-sm leading-relaxed">
        <p className="text-[#4a6a4a] text-xs">Last updated: June 2025 · Rewrite Labs</p>

        {[
          {
            title: 'What We Collect',
            body: `Sage collects only the information you provide during onboarding (name, health goal, weight) and the food logs, water intake, and weight entries you record. If you enable cloud sync, this data is stored in Supabase under your account. Without cloud sync, all data stays on your device.`,
          },
          {
            title: 'How We Use Your Data',
            body: `Your data is used solely to personalize your nutrition experience — calculating macro targets, tracking progress, and generating AI-powered food logs. We do not sell, rent, or share your personal data with third parties for marketing purposes.`,
          },
          {
            title: 'AI & Third-Party Services',
            body: `Meal logging uses an AI model (via Groq API). When you log a meal, the text you enter is sent to Groq for processing. No personally identifiable information is included in these requests. Groq's privacy policy governs their data handling.`,
          },
          {
            title: 'Payments',
            body: `Sage Pro subscriptions are processed by Razorpay. We do not store your card details. Razorpay's privacy policy governs payment data. We store only your subscription status to unlock Pro features.`,
          },
          {
            title: 'Data Storage & Security',
            body: `Local data is stored in your browser's localStorage. Cloud data (when enabled) is stored in Supabase with row-level security — only you can access your own records. We use HTTPS for all communications.`,
          },
          {
            title: 'Your Rights',
            body: `You can delete all your data at any time from the Profile → Clear all data option. If you use cloud sync, deleting your account removes all server-side data. You may contact us to request a data export or permanent deletion.`,
          },
          {
            title: 'Children',
            body: `Sage is not intended for users under 13 years of age. We do not knowingly collect data from children.`,
          },
          {
            title: 'Contact',
            body: `For any privacy-related questions, reach us at: rewritelabshq@gmail.com`,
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
