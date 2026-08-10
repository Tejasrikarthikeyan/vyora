import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Store } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function SellerRegister() {
  const { signIn } = useApp();
  const navigate = useNavigate();
  const [shopName, setShopName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    signIn(email, password);
    setLoading(false);
    navigate('/seller/dashboard');
  };

  return (
    <div className="min-h-screen bg-soft-cream flex items-center justify-center px-6 py-32">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-terracotta text-white rounded-2xl flex items-center justify-center font-bold text-xl">V</div>
            <span className="text-deep-green font-bold text-2xl">Vyora</span>
          </Link>
          <div className="w-16 h-16 bg-deep-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Store size={28} className="text-deep-green" />
          </div>
          <h1 className="text-3xl font-black text-deep-green">Start Selling</h1>
          <p className="text-gray-500 font-medium mt-2">Register your artisan shop on Vyora</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-5">
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Shop / Artisan Name</label>
            <input
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
              placeholder="Kamala's Honey Farm"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Email Address</label>
            <input
              type="email"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
              placeholder="artisan@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Phone Number</label>
            <input
              type="tel"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
              placeholder="+91 XXXXX XXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                placeholder="Min 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <Button type="submit" fullWidth size="lg" variant="secondary" loading={loading}>
            Register My Shop
          </Button>
        </form>

        <p className="text-center text-sm font-medium text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/seller/login" className="text-terracotta font-bold hover:underline">
            Seller Login
          </Link>
        </p>
      </div>
    </div>
  );
}
