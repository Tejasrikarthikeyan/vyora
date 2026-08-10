import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

const inputClass =
  'w-full bg-white border border-[--color-hairline] rounded-[16px] pl-11 pr-4 py-3.5 text-[--color-olive] placeholder:text-[--color-slate]/60 outline-none focus:border-[--color-coral]/60 text-[15px]';

export default function SignIn() {
  const { signIn } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    signIn(email, password);
    navigate('/');
  };

  return (
    <div className="max-w-[440px] mx-auto px-5 py-20">
      <div className="text-center mb-8">
        <span className="w-12 h-12 rounded-[14px] bg-[--color-coral] text-white font-extrabold flex items-center justify-center text-2xl mx-auto">
          V
        </span>
        <h1 className="text-3xl font-extrabold text-[--color-olive] mt-4">Welcome back</h1>
        <p className="text-[--color-slate] mt-1.5">Sign in to continue to Vayora</p>
      </div>

      <form onSubmit={onSubmit} className="bg-white border border-[--color-hairline] rounded-[28px] p-7 sm:p-8 space-y-5">
        <div className="relative">
          <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[--color-slate]" />
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            placeholder="Email address"
          />
        </div>
        <div className="relative">
          <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[--color-slate]" />
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
            placeholder="Password"
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-[--color-olive]">
            <input type="checkbox" className="accent-[--color-coral]" /> Remember me
          </label>
          <a href="#" className="text-[--color-coral] font-semibold">
            Forgot password?
          </a>
        </div>

        <Button type="submit" fullWidth size="lg">
          Sign In
        </Button>
      </form>

      <p className="text-center text-sm text-[--color-slate] mt-6">
        Don't have an account?{' '}
        <Link to="/signup" className="text-[--color-coral] font-semibold">
          Create Account
        </Link>
      </p>
    </div>
  );
}
