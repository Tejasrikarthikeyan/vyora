import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, LogIn } from 'lucide-react';
import Button from './Button';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, user, signOut } = useApp();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'My Orders', path: '/customer/orders' },
    { name: 'Sell Now', path: '/become-seller' },
    { name: 'Seller Dashboard', path: '/seller/dashboard' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'h-20 bg-white/80 backdrop-blur-lg shadow-sm border-b border-white/40'
          : 'h-24 bg-transparent'
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-terracotta text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg shadow-terracotta/20 transform group-hover:rotate-6 transition-transform">
            V
          </div>
          <span className="text-deep-green font-bold text-2xl tracking-tight">Vyora</span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors relative py-2 group ${
                  isActive ? 'text-terracotta' : 'text-gray-600 hover:text-terracotta'
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-terracotta transform origin-left transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Link
            to="/products"
            className="p-2.5 text-gray-500 hover:text-terracotta hover:bg-white rounded-xl transition-all hidden sm:block"
            aria-label="Search"
          >
            <Search size={20} />
          </Link>

          <Link
            to="/cart"
            className="relative p-2.5 text-gray-500 hover:text-terracotta hover:bg-white rounded-xl transition-all"
            aria-label="Cart"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-terracotta text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </Link>

          <div className="h-6 w-px bg-gray-200 mx-2 hidden lg:block" />

          {user ? (
            <div className="hidden lg:block font-semibold">
              <Button size="md" variant="outline" onClick={signOut}>
                Logout
              </Button>
            </div>
          ) : (
            <Link to="/customer/login" className="hidden lg:block font-semibold">
              <Button size="md" variant="primary" icon={LogIn}>
                Sign In
              </Button>
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-gray-600 hover:bg-white rounded-xl transition-all"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`lg:hidden fixed inset-0 top-[80px] bg-white transform transition-transform duration-500 ease-in-out ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 space-y-6">
          <ul className="space-y-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="block text-2xl font-bold text-gray-800"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="pt-6 border-t border-gray-100 space-y-4">
            {user ? (
              <Button
                fullWidth
                size="lg"
                variant="outline"
                onClick={() => {
                  signOut();
                  setMobileOpen(false);
                }}
              >
                Logout
              </Button>
            ) : (
              <Link to="/customer/login" onClick={() => setMobileOpen(false)}>
                <Button fullWidth size="lg">
                  Login to Account
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
