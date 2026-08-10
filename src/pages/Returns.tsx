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

export default function Returns() {
  return (
    <StaticPage title="Returns & Replacements">
      <h2 className="text-xl font-bold text-deep-green">Return Policy</h2>
      <p>We offer a 7-day return window for all products. Items must be unused, in original condition, and returned with original packaging. Due to the handmade nature of products, minor variations in size, color, or texture are not eligible for return.</p>
      <h2 className="text-xl font-bold text-deep-green">Eligible Returns</h2>
      <p>Products that arrive damaged, defective, or significantly different from the listing description are eligible for a full refund or replacement.</p>
      <h2 className="text-xl font-bold text-deep-green">How to Initiate a Return</h2>
      <p>Go to My Orders in your customer portal, select the order, and click "Request Replacement". Our team will review your request within 24 hours and arrange a pickup if eligible.</p>
      <h2 className="text-xl font-bold text-deep-green">Refund Timeline</h2>
      <p>Approved refunds are processed within 3–5 business days to your original payment method.</p>
    </StaticPage>
  );
}
