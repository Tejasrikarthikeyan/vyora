import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, ShieldCheck, Sparkles, Store } from 'lucide-react';
import Button from '../components/Button';

export default function BecomeSeller() {
  const steps = [
    { step: '01', title: 'Register Your Shop', desc: 'Create a free seller account with your artisan name, phone and email.' },
    { step: '02', title: 'List Your Products', desc: 'Upload product photos, write descriptions, and set prices with our AI estimator.' },
    { step: '03', title: 'Receive Orders', desc: 'Get real-time notifications for new orders and manage fulfillment easily.' },
    { step: '04', title: 'Get Paid', desc: 'Weekly direct bank transfers with full transaction transparency.' },
  ];

  const benefits = [
    { icon: TrendingUp, title: 'Zero Commission for 6 Months', desc: 'Start selling without any platform fees for your first 6 months.' },
    { icon: Sparkles, title: 'AI-Powered Pricing', desc: 'Get smart price suggestions to maximise your earnings.' },
    { icon: ShieldCheck, title: 'Secure Payments', desc: 'Bank-grade security with weekly settlements directly to your account.' },
    { icon: Store, title: 'Your Digital Storefront', desc: 'A beautiful, personalised seller page that tells your artisan story.' },
  ];

  return (
    <div className="min-h-screen bg-soft-cream">
      {/* Hero */}
      <section className="pt-36 pb-24 text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-terracotta/8 blur-[150px] rounded-full -z-10" />
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-deep-green/10 text-deep-green px-4 py-2 rounded-full text-sm font-bold mb-6">
            <Store size={16} /> Become a Vyora Seller
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-deep-green leading-tight mb-6">
            Sell Your Craft to{' '}
            <span className="text-terracotta">the World</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 font-medium mb-10 leading-relaxed">
            Join 5,000+ rural artisans already earning on Vyora. No middlemen, no hassle — just your products reaching customers who value authentic craftsmanship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/seller/register">
              <Button size="lg" className="px-10" icon={ArrowRight}>Start Selling Free</Button>
            </Link>
            <Link to="/seller/login">
              <Button variant="outline" size="lg" className="px-10 bg-white/60 border-gray-200 text-gray-700 hover:border-terracotta">
                Existing Seller Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-deep-green">Why Sell on Vyora?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="bg-soft-cream rounded-2xl p-6 border border-gray-100">
                <div className="w-12 h-12 bg-terracotta/10 text-terracotta rounded-xl flex items-center justify-center mb-4">
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-deep-green text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm font-medium">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 bg-soft-cream">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-deep-green">How It Works</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-16 h-16 bg-terracotta text-white rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-4 shadow-lg shadow-terracotta/20">
                  {step.step}
                </div>
                <h3 className="font-bold text-deep-green text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm font-medium">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-deep-green text-white text-center px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-black mb-4">Ready to Start Selling?</h2>
          <p className="text-white/70 font-medium mb-8">
            Join thousands of artisans who have transformed their livelihoods with Vyora.
          </p>
          <Link to="/seller/register">
            <Button size="lg" className="px-12 bg-terracotta hover:bg-terracotta-dark" icon={ArrowRight}>
              Create Free Seller Account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
