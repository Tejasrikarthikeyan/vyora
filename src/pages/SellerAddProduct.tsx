import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function SellerAddProduct() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [estimating, setEstimating] = useState(false);
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: '',
    category: 'honey',
    description: '',
    price: '',
    stock: '',
    imageUrl: '',
  });

  const handleEstimate = async () => {
    if (!form.name || !form.category) {
      showToast('Please fill in the product name and category first');
      return;
    }
    setEstimating(true);
    await new Promise((r) => setTimeout(r, 1800));
    // Simulate AI price estimation
    const basePrice = { honey: 450, pottery: 850, textiles: 1200, spices: 250 }[form.category] || 500;
    const variance = Math.floor(Math.random() * 200) - 100;
    setEstimatedPrice(basePrice + variance);
    setEstimating(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Product added successfully!');
    navigate('/seller/products');
  };

  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-2xl mx-auto px-6">
        <button
          onClick={() => navigate('/seller/products')}
          className="flex items-center gap-2 text-gray-500 hover:text-deep-green font-semibold mb-6 transition-colors"
        >
          <ArrowLeft size={18} /> Back to Products
        </button>

        <h1 className="text-4xl font-black text-deep-green mb-2">Add New Product</h1>
        <p className="text-gray-500 font-medium mb-8">List your handcrafted product on Vyora</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            <h2 className="text-lg font-bold text-deep-green">Product Details</h2>

            <div>
              <label className="text-sm font-semibold text-gray-600 mb-1 block">Product Name</label>
              <input
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                placeholder="e.g. Wild Forest Honey"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600 mb-1 block">Category</label>
              <select
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta bg-white"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="honey">Organic Honey</option>
                <option value="pottery">Handmade Pottery</option>
                <option value="textiles">Tribal Textiles</option>
                <option value="spices">Forest Spices</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600 mb-1 block">Description</label>
              <textarea
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta h-28 resize-none"
                placeholder="Describe how your product is made..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600 mb-1 block">Image URL</label>
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                placeholder="https://images.unsplash.com/..."
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              />
            </div>
          </div>

          {/* AI Price Estimator */}
          <div className="bg-gradient-to-br from-deep-green to-olive-green rounded-2xl p-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={20} className="text-amber-300" />
              <h2 className="text-lg font-bold">AI Price Estimator</h2>
            </div>
            <p className="text-white/70 text-sm mb-5">
              Let our AI suggest the optimal price for your product based on category, quality, and market trends.
            </p>
            {estimatedPrice && (
              <div className="bg-white/10 rounded-xl p-4 mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white/60 uppercase tracking-wider">Suggested Price</p>
                  <p className="text-3xl font-black mt-0.5">₹{estimatedPrice}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, price: String(estimatedPrice) })}
                  className="bg-white text-deep-green text-sm font-bold px-4 py-2 rounded-xl hover:bg-white/90 transition"
                >
                  Use This Price
                </button>
              </div>
            )}
            <Button
              type="button"
              variant="ghost"
              className="bg-white/20 text-white hover:bg-white/30 border-0"
              icon={Sparkles}
              onClick={handleEstimate}
              loading={estimating}
            >
              {estimating ? 'Estimating…' : 'Estimate Price with AI'}
            </Button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            <h2 className="text-lg font-bold text-deep-green">Pricing & Stock</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-600 mb-1 block">Price (₹)</label>
                <input
                  type="number"
                  required
                  min="1"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                  placeholder="499"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600 mb-1 block">Stock Quantity</label>
                <input
                  type="number"
                  required
                  min="1"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                  placeholder="50"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                />
              </div>
            </div>
          </div>

          <Button type="submit" fullWidth size="lg">
            List Product on Vyora
          </Button>
        </form>
      </div>
    </div>
  );
}
