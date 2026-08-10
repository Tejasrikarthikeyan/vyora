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

export default function Shipping() {
  return (
    <StaticPage title="Shipping Information">
      <h2 className="text-xl font-bold text-deep-green">Delivery Timelines</h2>
      <p>Standard delivery: 5–7 business days. Express delivery: 2–3 business days (available in select cities). Remote areas and villages: 7–10 business days.</p>
      <h2 className="text-xl font-bold text-deep-green">Shipping Charges</h2>
      <p>A flat shipping fee of ₹49 applies to all orders. Orders above ₹999 qualify for free standard shipping.</p>
      <h2 className="text-xl font-bold text-deep-green">Order Tracking</h2>
      <p>Once your order ships, you will receive an email and SMS with a tracking link. You can also track orders in your customer portal under "My Orders".</p>
      <h2 className="text-xl font-bold text-deep-green">Packaging</h2>
      <p>All products are packed with care using eco-friendly materials. Fragile items like pottery are triple-wrapped. Each package includes a handwritten note from the artisan.</p>
    </StaticPage>
  );
}
