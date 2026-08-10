import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Heart } from 'lucide-react';

const socialIcons = [
  // Facebook
  (props: any) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.25-1.5 1.55-1.5H16.7V3.7c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.42-3.9 4V10H8v3.1h2.46V21h3.04z" />
    </svg>
  ),
  // X / Twitter
  (props: any) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2.9h3.3l-7.2 8.2 8.5 11.2h-6.6l-5.2-6.8-5.9 6.8H2.5l7.7-8.8L2 2.9h6.8l4.7 6.2 5.4-6.2Zm-1.15 17.4h1.83L7.35 4.6H5.4l12.35 15.7Z" />
    </svg>
  ),
  // Instagram
  (props: any) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-black text-terracotta">
              Vyora<span className="text-olive-green">.</span>
            </Link>
            <p className="text-gray-500 font-medium leading-relaxed">
              Connecting world-class artisans from rural India to global markets. Empowering traditions through modern commerce.
            </p>
            <div className="flex gap-4">
              {socialIcons.map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-soft-cream flex items-center justify-center text-gray-400 hover:bg-terracotta hover:text-white transition-all"
                  aria-label="Social Link"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-deep-green mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Our Products', path: '/products' },
                { name: 'Become a Seller', path: '/become-seller' },
                { name: 'Success Stories', path: '/success-stories' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-500 hover:text-terracotta transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-deep-green mb-6">Support</h4>
            <ul className="space-y-4">
              {[
                { name: 'Privacy Policy', path: '/privacy' },
                { name: 'Terms of Service', path: '/terms' },
                { name: 'Shipping Info', path: '/shipping' },
                { name: 'Returns', path: '/returns' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-500 hover:text-terracotta transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-deep-green mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-terracotta shrink-0 mt-1" />
                <span className="text-gray-500 font-medium">
                  123 Artisan Village, Raipur, Chhattisgarh, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-terracotta shrink-0" />
                <span className="text-gray-500 font-medium">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-terracotta shrink-0" />
                <span className="text-gray-500 font-medium">hello@vyora.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-400 font-medium">
            © {new Date().getFullYear()} Vyora. All Rights Reserved.
          </p>
          <div className="flex items-center gap-1 text-sm text-gray-400 font-medium">
            Made with <Heart size={14} className="fill-red-400 text-red-400" /> for India's Artisans
          </div>
        </div>
      </div>
    </footer>
  );
}
