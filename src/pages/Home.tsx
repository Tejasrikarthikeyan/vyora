import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Star, ShieldCheck, Heart, Users, TrendingUp } from 'lucide-react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/mockData';

export default function Home() {
  return (
    <div className="bg-soft-cream min-h-screen flex flex-col selection:bg-terracotta selection:text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-terracotta/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-olive-green/5 blur-[100px] rounded-full" />
        </div>

        <div className="max-w-screen-xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white shadow-sm mb-6">
                <span className="flex h-2 w-2 rounded-full bg-terracotta animate-ping" />
                <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">
                  Empowering 5000+ Rural Artisans
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-deep-green leading-tight mb-8">
                Crafted with{' '}
                <span className="text-terracotta relative inline-block">
                  Love
                  <span className="absolute bottom-2 left-0 w-full h-3 bg-terracotta/10 -z-10 rounded-full" />
                </span>{' '}
                in Rural India.
              </h1>

              <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed font-medium">
                Discover a curated collection of organic, handmade products directly from the heart of Indian villages. Every purchase tells a story of empowerment and tradition.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <Link to="/products">
                  <Button size="lg" className="px-10 h-16 text-lg" icon={ShoppingBag}>
                    Shop Collection
                  </Button>
                </Link>
                <Link to="/become-seller">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-10 h-16 text-lg bg-white/50 border-gray-200 text-gray-700 hover:border-terracotta"
                  >
                    Become a Seller
                  </Button>
                </Link>
              </div>

              <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-70 hover:opacity-100 transition-all duration-500">
                <div className="flex items-center gap-2">
                  <Star size={20} className="fill-amber-400 text-amber-400" />
                  <span className="font-bold text-gray-800">4.9/5 Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={20} className="text-deep-green" />
                  <span className="font-bold text-gray-800">Secure Trade</span>
                </div>
              </div>
            </div>

            {/* Hero Visual Cards */}
            <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="w-full aspect-[4/5] rounded-[2rem] shadow-2xl border-4 border-white overflow-hidden transform -rotate-3 hover:rotate-0 transition-transform duration-500 bg-gray-100">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src="/assets/artisan-hero.mp4" type="video/mp4" />
                    <source src="https://sync312.vercel.app/assets/artisan-hero-Dw5KgAxz.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="w-full aspect-[4/5] rounded-[2rem] shadow-2xl border-4 border-white overflow-hidden mt-8 transform rotate-3 hover:rotate-0 transition-transform duration-500 bg-gray-100">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src="/assets/user-hero.mp4" type="video/mp4" />
                    <source src="https://sync312.vercel.app/assets/user-hero-sMVZ6x7k.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce">
                <div className="text-terracotta font-black text-xl">100%</div>
                <div className="text-[10px] uppercase font-bold text-gray-400">Organic</div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-deep-green text-white p-4 rounded-2xl shadow-xl rotate-12">
                <Heart className="fill-red-500 text-red-500 w-8 h-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white/30 backdrop-blur-sm">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-xs font-black text-terracotta uppercase tracking-[0.3em] mb-3">
                Explore Collections
              </h2>
              <h3 className="text-4xl font-bold text-deep-green">Curated Categories</h3>
            </div>
            <Link to="/products">
              <Button variant="ghost" icon={ArrowRight} className="text-gray-500">
                View All
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className={`${cat.color} p-8 rounded-[2rem] group cursor-pointer hover:scale-[1.03] transition-all border-0 shadow-lg shadow-gray-200/50 block`}
              >
                <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-1">{cat.name}</h4>
                <p className="text-sm font-medium text-gray-500">{cat.items}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-xs font-black text-terracotta uppercase tracking-[0.3em] mb-3">
                Direct From Villages
              </h2>
              <h3 className="text-4xl font-bold text-deep-green">Featured Treasures</h3>
            </div>
            <Link to="/products">
              <Button variant="ghost" icon={ArrowRight} className="text-gray-500">
                Shop All
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Features */}
      <section className="py-32 bg-soft-cream">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-deep-green mb-6 leading-tight">
              Empowering Rural India Through Commerce
            </h2>
            <p className="text-gray-500 font-medium text-lg">
              We bridge the gap between traditional craftsmanship and modern convenience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: 'Direct From Makers',
                desc: 'Eliminating middlemen to ensure fair pricing and maximum profit for artisans.',
                icon: <ShoppingBag className="w-8 h-8" />,
                color: 'text-terracotta',
                bg: 'bg-terracotta/10',
              },
              {
                title: 'Sustainable Growth',
                desc: 'Every purchase supports rural development and keeps traditional arts alive.',
                icon: <Users className="w-8 h-8" />,
                color: 'text-olive-green',
                bg: 'bg-olive-green/10',
              },
              {
                title: 'AI Assisted Quality',
                desc: 'Smart pricing and automated quality checks ensure you get the best value.',
                icon: <TrendingUp className="w-8 h-8" />,
                color: 'text-blue-600',
                bg: 'bg-blue-600/10',
              },
            ].map((f, i) => (
              <div
                key={i}
                className="group p-8 rounded-[2rem] border border-gray-100 bg-white hover:border-terracotta/20 transition-all shadow-sm"
              >
                <div className={`w-16 h-16 rounded-2xl ${f.bg} ${f.color} flex items-center justify-center mb-6`}>
                  {f.icon}
                </div>
                <h3 className="text-2xl font-bold text-deep-green mb-3">{f.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
