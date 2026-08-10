import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/mockData';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [organicOnly, setOrganicOnly] = useState(false);
  const [handmadeOnly, setHandmadeOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [showFilters, setShowFilters] = useState(false);

  const activeCategory = params.get('category') ?? 'all';

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.artisanName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.village || '').toLowerCase().includes(q) ||
        (p.state || '').toLowerCase().includes(q);
      const matchesOrganic = !organicOnly || p.organic;
      const matchesHandmade = !handmadeOnly || p.handmade;
      const matchesPrice = p.price <= maxPrice;
      return matchesCategory && matchesQuery && matchesOrganic && matchesHandmade && matchesPrice;
    });

    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [activeCategory, query, sortBy, organicOnly, handmadeOnly, maxPrice]);

  const setCategory = (id: string) => {
    if (id === 'all') params.delete('category');
    else params.set('category', id);
    setParams(params, { replace: true });
  };

  const clearFilters = () => {
    setQuery('');
    setSortBy('featured');
    setOrganicOnly(false);
    setHandmadeOnly(false);
    setMaxPrice(2000);
    params.delete('category');
    setParams(params, { replace: true });
  };

  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-screen-xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-black text-deep-green">
            Shop <span className="text-terracotta">Collection</span>
          </h1>
          <p className="text-gray-500 font-medium text-lg mt-3 max-w-2xl">
            Authentic handcrafted products directly from India's rural artisans. Every purchase empowers a maker.
          </p>
        </div>

        {/* Search + Filter Bar */}
        <div className="flex flex-wrap items-center mb-5 gap-3">
          <div className="flex-1 min-w-[260px] relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product, artisan, village..."
              className="w-full pl-11 pr-5 py-3.5 rounded-2xl border border-gray-200 bg-white text-deep-green placeholder:text-gray-400 outline-none focus:border-terracotta/50 focus:ring-2 focus:ring-terracotta/10 shadow-sm text-[15px] font-medium"
            />
          </div>

          <div className="relative shrink-0 flex items-center bg-white border border-gray-200 rounded-2xl px-3.5 py-2.5 shadow-sm text-sm">
            <ArrowUpDown size={15} className="text-terracotta mr-2" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent font-semibold text-deep-green outline-none cursor-pointer pr-2"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <button
            onClick={() => setShowFilters((prev) => !prev)}
            className={`px-4 py-3 rounded-2xl border text-sm font-semibold flex items-center gap-2 transition-all shadow-sm shrink-0 ${
              showFilters || organicOnly || handmadeOnly || maxPrice < 2000
                ? 'bg-terracotta text-white border-terracotta'
                : 'bg-white border-gray-200 text-deep-green hover:border-terracotta/50'
            }`}
          >
            <SlidersHorizontal size={17} />
            Filters
            {(organicOnly || handmadeOnly || maxPrice < 2000) && (
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            )}
          </button>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-8 shadow-sm grid sm:grid-cols-3 gap-6">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-deep-green mb-3 block">
                Max Price: ₹{maxPrice}
              </label>
              <input
                type="range"
                min={200}
                max={2000}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-terracotta cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1 font-semibold">
                <span>₹200</span><span>₹2,000</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-deep-green mb-3 block">
                Certifications
              </label>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 cursor-pointer">
                  <input type="checkbox" checked={organicOnly} onChange={(e) => setOrganicOnly(e.target.checked)} className="w-4 h-4 rounded accent-terracotta" />
                  100% Organic
                </label>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 cursor-pointer">
                  <input type="checkbox" checked={handmadeOnly} onChange={(e) => setHandmadeOnly(e.target.checked)} className="w-4 h-4 rounded accent-terracotta" />
                  Handmade Only
                </label>
              </div>
            </div>

            <div className="flex items-end justify-end gap-3">
              <button onClick={clearFilters} className="px-4 py-2 rounded-xl text-xs font-bold text-terracotta hover:bg-terracotta/10 transition-colors">Reset</button>
              <button onClick={() => setShowFilters(false)} className="px-5 py-2.5 rounded-xl bg-deep-green text-white text-xs font-bold hover:opacity-90 transition">Apply</button>
            </div>
          </div>
        )}

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 mb-6">
          <button
            onClick={() => setCategory('all')}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold shrink-0 transition-colors ${
              activeCategory === 'all'
                ? 'bg-terracotta text-white shadow-sm'
                : 'bg-white text-deep-green border border-gray-200 hover:border-terracotta/50'
            }`}
          >
            All Categories
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold shrink-0 border transition-colors ${
                activeCategory === c.id
                  ? 'bg-terracotta text-white border-terracotta shadow-sm'
                  : 'bg-white text-deep-green border-gray-200 hover:border-terracotta/50'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
          <p className="text-xs font-bold tracking-widest text-gray-400 uppercase">
            Showing {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            {organicOnly && (
              <span className="inline-flex items-center gap-1 bg-terracotta/10 text-terracotta text-xs font-bold px-3 py-1 rounded-full">
                Organic <X size={12} className="cursor-pointer" onClick={() => setOrganicOnly(false)} />
              </span>
            )}
            {handmadeOnly && (
              <span className="inline-flex items-center gap-1 bg-terracotta/10 text-terracotta text-xs font-bold px-3 py-1 rounded-full">
                Handmade <X size={12} className="cursor-pointer" onClick={() => setHandmadeOnly(false)} />
              </span>
            )}
            {maxPrice < 2000 && (
              <span className="inline-flex items-center gap-1 bg-terracotta/10 text-terracotta text-xs font-bold px-3 py-1 rounded-full">
                Under ₹{maxPrice} <X size={12} className="cursor-pointer" onClick={() => setMaxPrice(2000)} />
              </span>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-200 rounded-2xl py-20 text-center bg-white/50">
            <Search size={40} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-deep-green mb-2">No products found</h3>
            <p className="text-gray-500 text-sm mb-6">Try adjusting your search or filters.</p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center px-6 py-2.5 rounded-xl border-2 border-terracotta text-terracotta font-semibold text-sm hover:bg-terracotta/5 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
