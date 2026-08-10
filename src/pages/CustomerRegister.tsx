import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function CustomerRegister() {
  const { signIn } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    signIn(email, password);
    setLoading(false);
    navigate('/customer/orders');
  };

  return (
    <div className="min-h-screen bg-soft-cream flex items-center justify-center px-6 py-32">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-terracotta text-white rounded-2xl flex items-center justify-center font-bold text-xl">V</div>
            <span className="text-deep-green font-bold text-2xl">Vyora</span>
          </Link>
          <h1 className="text-3xl font-black text-deep-green">Create Account</h1>
          <p className="text-gray-500 font-medium mt-2">Join Vyora as a customer</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-5">
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Full Name</label>
            <input
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition"
              placeholder="Rahul Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Email Address</label>
            <input
              type="email"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition"
                placeholder="Min 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <Button type="submit" fullWidth size="lg" loading={loading}>
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm font-medium text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/customer/login" className="text-terracotta font-bold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
