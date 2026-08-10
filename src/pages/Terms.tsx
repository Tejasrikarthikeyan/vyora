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

export default function Terms() {
  return (
    <StaticPage title="Terms of Service">
      <p>By using Vyora, you agree to the following terms and conditions. Please read them carefully.</p>
      <h2 className="text-xl font-bold text-deep-green">Buyer Terms</h2>
      <p>All products listed on Vyora are handcrafted by verified artisans. Slight variations in color, texture, and size are natural characteristics of handmade products. You agree to accept minor variations from product images.</p>
      <h2 className="text-xl font-bold text-deep-green">Seller Terms</h2>
      <p>Sellers must list only authentic, handcrafted products. Misrepresentation of product origin or quality will result in immediate suspension. Sellers agree to ship orders within 3 business days of placement.</p>
      <h2 className="text-xl font-bold text-deep-green">Prohibited Activities</h2>
      <p>Users may not use Vyora for fraudulent transactions, harassment of other users, or listing non-handcrafted or mass-produced items.</p>
      <h2 className="text-xl font-bold text-deep-green">Contact</h2>
      <p>For terms-related questions, contact legal@vyora.com</p>
    </StaticPage>
  );
}
