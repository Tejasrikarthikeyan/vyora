function StaticPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-soft-cream pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl font-black text-deep-green mb-8">{title}</h1>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6 text-gray-600 font-medium leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Privacy() {
  return (
    <StaticPage title="Privacy Policy">
      <p>Last updated: August 2026</p>
      <h2 className="text-xl font-bold text-deep-green">Information We Collect</h2>
      <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support. This includes name, email address, phone number, shipping address, and payment information.</p>
      <h2 className="text-xl font-bold text-deep-green">How We Use Your Information</h2>
      <p>We use the information we collect to process orders, send transactional emails, improve our platform, and connect artisan sellers with buyers. We never sell your personal data to third parties.</p>
      <h2 className="text-xl font-bold text-deep-green">Data Security</h2>
      <p>We implement industry-standard security measures to protect your personal information. All payments are processed through certified payment gateways with end-to-end encryption.</p>
      <h2 className="text-xl font-bold text-deep-green">Contact</h2>
      <p>For privacy-related questions, contact us at privacy@vyora.com</p>
    </StaticPage>
  );
}
