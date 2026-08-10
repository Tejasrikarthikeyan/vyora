import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, Leaf, MapPin, ShieldCheck, ShoppingBag, Sprout, Star, Minus, Plus, ArrowRight, CheckCircle2 } from 'lucide-react';
import { findArtisan, findProduct } from '../data/mockData';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = findProduct(id ?? '');
  const { addToCart, wishlist, toggleWishlist, showToast } = useApp();
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'origin' | 'reviews'>('overview');

  // Customer Reviews local state
  const [reviewsList, setReviewsList] = useState([
    {
      id: 1,
      author: 'Ananya Sharma',
      rating: 5,
      date: '2 days ago',
      comment: 'Absolutely stunning quality! The raw honey tastes unlike anything you get in commercial supermarkets.',
    },
    {
      id: 2,
      author: 'Vikram Mehta',
      rating: 5,
      date: '1 week ago',
      comment: 'Authentic craftsmanship. Delivered carefully packaged with a sweet handwritten note from the artisan.',
    },
  ]);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [showReviewForm, setShowReviewForm] = useState(false);

  if (!product) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24 text-center">
        <h2 className="text-2xl font-bold text-deep-green">Product not found</h2>
        <Link to="/products" className="text-terracotta font-semibold mt-2 inline-block">
          Back to Shop
        </Link>
      </div>
    );
  }

  const artisan = findArtisan(product.artisanId || '');
  const isWishlisted = wishlist.has(product.id);
  const directArtisanEarnings = Math.round(product.price * 0.85);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor || !newReviewComment) return;
    setReviewsList([
      {
        id: Date.now(),
        author: newReviewAuthor,
        rating: newReviewRating,
        date: 'Just now',
        comment: newReviewComment,
      },
      ...reviewsList,
    ]);
    setNewReviewAuthor('');
    setNewReviewComment('');
    setShowReviewForm(false);
    showToast('Thank you! Your review has been published.');
  };

  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
    <div className="max-w-screen-xl mx-auto px-6">
      {/* Product Image & Purchase Panel */}
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <div className="rounded-[28px] overflow-hidden aspect-[4/5] mb-4 bg-white border border-[--color-hairline] shadow-sm">
            <img src={product.images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex gap-3">
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setActiveImage(i)}
                className={`w-20 h-20 rounded-[16px] overflow-hidden border-2 transition-all ${
                  activeImage === i ? 'border-[--color-coral] scale-105 shadow-sm' : 'border-transparent opacity-80'
                }`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-[--color-coral] uppercase mb-2">
            {product.category.replace('-', ' ')}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[--color-olive] leading-tight">{product.name}</h1>

          <div className="flex items-center gap-2 mt-3">
            <Star size={16} className="fill-[--color-coral] text-[--color-coral]" />
            <span className="font-bold text-[--color-olive]">{product.rating}</span>
            <span className="text-sm text-[--color-slate]">({product.reviewCount + reviewsList.length - 2} verified reviews)</span>
          </div>

          <div className="flex items-baseline gap-3 mt-5">
            <span className="text-3xl font-extrabold text-[--color-olive]">₹{product.price}</span>
            {product.compareAtPrice && (
              <span className="text-lg text-[--color-slate] line-through">₹{product.compareAtPrice}</span>
            )}
          </div>

          {/* Social Impact Metric Callout */}
          <div className="mt-4 bg-[--color-cream-soft] border border-[--color-coral]/20 rounded-[18px] p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[--color-coral-light] text-[--color-coral] flex items-center justify-center shrink-0">
              <CheckCircle2 size={18} />
            </div>
            <p className="text-xs font-semibold text-[--color-olive]">
              <span className="font-extrabold text-[--color-coral]">Direct Impact:</span> ₹{directArtisanEarnings} from this order goes directly to {product.artisanName}'s family in {product.village}.
            </p>
          </div>

          <p className="text-[--color-slate] leading-relaxed mt-5">{product.description}</p>

          {/* Artisan Location Tag */}
          <Link to={`/artisan/${product.artisanId}`} className="inline-flex items-center gap-2 mt-5 text-sm text-[--color-olive] font-bold hover:text-[--color-coral] transition-colors">
            <MapPin size={16} className="text-[--color-coral]" />
            Handcrafted by {product.artisanName} · {product.village}, {product.state}
            <ArrowRight size={14} />
          </Link>

          <div className="flex items-center gap-3 mt-7">
            <div className="flex items-center border border-[--color-hairline] bg-white rounded-[16px] overflow-hidden shadow-sm">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-11 h-12 flex items-center justify-center text-[--color-olive] hover:bg-[--color-cream-soft]"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center font-bold text-[--color-olive]">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                className="w-11 h-12 flex items-center justify-center text-[--color-olive] hover:bg-[--color-cream-soft]"
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
            <span className="text-sm text-[--color-slate] font-medium">{product.stock} in stock</span>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <Button icon={ShoppingBag} onClick={() => addToCart(product, qty)}>
              Add to Cart
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                addToCart(product, qty);
                navigate('/checkout');
              }}
            >
              Buy Now
            </Button>
            <Button
              variant={isWishlisted ? 'primary' : 'outline'}
              icon={Heart}
              onClick={() => toggleWishlist(product.id)}
            >
              {isWishlisted ? 'Wishlisted' : 'Wishlist'}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-8">
            {[
              { icon: <Sprout size={16} />, label: 'Handmade', show: product.handmade },
              { icon: <Leaf size={16} />, label: 'Organic', show: product.organic },
              { icon: <MapPin size={16} />, label: 'Direct from Artisan', show: true },
              { icon: <ShieldCheck size={16} />, label: 'Secure Trade', show: true },
            ]
              .filter((f) => f.show)
              .map((f) => (
                <div
                  key={f.label}
                  className="flex items-center gap-2 bg-white border border-[--color-hairline] rounded-[14px] px-3.5 py-3 text-sm font-semibold text-[--color-olive] shadow-sm"
                >
                  <span className="text-[--color-coral]">{f.icon}</span>
                  {f.label}
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Tabs Section: Overview / Origin / Reviews */}
      <div className="mt-20">
        <div className="flex border-b border-[--color-hairline] gap-8 mb-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 text-base font-extrabold transition-colors relative ${
              activeTab === 'overview' ? 'text-[--color-coral]' : 'text-[--color-slate] hover:text-[--color-olive]'
            }`}
          >
            Overview & Specifications
            {activeTab === 'overview' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[--color-coral]" />}
          </button>
          <button
            onClick={() => setActiveTab('origin')}
            className={`pb-4 text-base font-extrabold transition-colors relative ${
              activeTab === 'origin' ? 'text-[--color-coral]' : 'text-[--color-slate] hover:text-[--color-olive]'
            }`}
          >
            Village Origin & Craft
            {activeTab === 'origin' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[--color-coral]" />}
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 text-base font-extrabold transition-colors relative ${
              activeTab === 'reviews' ? 'text-[--color-coral]' : 'text-[--color-slate] hover:text-[--color-olive]'
            }`}
          >
            Reviews ({reviewsList.length})
            {activeTab === 'reviews' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[--color-coral]" />}
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="bg-white border border-[--color-hairline] rounded-[28px] p-8">
            <h3 className="text-xl font-bold text-[--color-olive] mb-3">Product Description</h3>
            <p className="text-[--color-slate] leading-relaxed text-base">{product.description}</p>
            <div className="grid sm:grid-cols-3 gap-6 mt-8 pt-6 border-t border-[--color-hairline]">
              <div>
                <span className="text-xs text-[--color-slate] font-semibold uppercase">Category</span>
                <p className="font-bold text-[--color-olive] mt-1 capitalize">{product.category}</p>
              </div>
              <div>
                <span className="text-xs text-[--color-slate] font-semibold uppercase">Artisan Partner</span>
                <p className="font-bold text-[--color-olive] mt-1">{product.artisanName}</p>
              </div>
              <div>
                <span className="text-xs text-[--color-slate] font-semibold uppercase">Region</span>
                <p className="font-bold text-[--color-olive] mt-1">{product.village}, {product.state}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Village Origin */}
        {activeTab === 'origin' && (
          <div className="bg-white border border-[--color-hairline] rounded-[28px] p-8">
            {artisan ? (
              <div className="grid sm:grid-cols-[auto_1fr] gap-6 items-start">
                <img
                  src={artisan.avatarSeed ? `https://loremflickr.com/200/200/artisan?lock=${artisan.avatarSeed}` : ''}
                  alt={artisan.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-[--color-cream-soft] shadow-sm"
                />
                <div>
                  <h3 className="text-2xl font-extrabold text-[--color-olive]">{artisan.name}</h3>
                  <p className="text-sm font-semibold text-[--color-coral] mt-0.5">
                    {artisan.village}, {artisan.state} · {artisan.yearsExperience} Years Heritage
                  </p>
                  <p className="text-[--color-slate] leading-relaxed mt-4">{artisan.story}</p>
                  <Link
                    to={`/artisan/${artisan.id}`}
                    className="inline-flex items-center gap-2 mt-5 text-sm font-extrabold text-[--color-coral] hover:underline"
                  >
                    View Full Artisan Profile & Gallery <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ) : (
              <p className="text-[--color-slate]">Origin details verified by Vayora Rural Collective.</p>
            )}
          </div>
        )}

        {/* Tab 3: Customer Reviews */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[--color-olive]">Buyer Feedback</h3>
              <button
                onClick={() => setShowReviewForm((p) => !p)}
                className="px-4 py-2 rounded-[14px] bg-[--color-coral] text-white text-sm font-semibold hover:bg-[--color-coral-dark] transition-colors shadow-sm"
              >
                Write a Review
              </button>
            </div>

            {/* Review Form */}
            {showReviewForm && (
              <form onSubmit={handleAddReview} className="bg-white border border-[--color-hairline] rounded-[24px] p-6 space-y-4 shadow-md">
                <h4 className="font-bold text-[--color-olive]">Share your experience</h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    value={newReviewAuthor}
                    onChange={(e) => setNewReviewAuthor(e.target.value)}
                    className="w-full bg-[--color-cream-soft] border border-[--color-hairline] rounded-[14px] px-4 py-3 text-sm text-[--color-olive] outline-none"
                  />
                  <select
                    value={newReviewRating}
                    onChange={(e) => setNewReviewRating(Number(e.target.value))}
                    className="w-full bg-[--color-cream-soft] border border-[--color-hairline] rounded-[14px] px-4 py-3 text-sm text-[--color-olive] outline-none"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                    <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                    <option value={3}>⭐⭐⭐ (3/5)</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Write your review here..."
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  className="w-full bg-[--color-cream-soft] border border-[--color-hairline] rounded-[14px] px-4 py-3 text-sm text-[--color-olive] outline-none"
                />
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(false)}
                    className="px-4 py-2 text-sm text-[--color-slate]"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="px-5 py-2 bg-[--color-olive] text-white text-sm font-bold rounded-[14px]">
                    Submit Review
                  </button>
                </div>
              </form>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
              {reviewsList.map((r) => (
                <div key={r.id} className="bg-white border border-[--color-hairline] rounded-[22px] p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-[--color-olive]">{r.author}</span>
                    <span className="text-xs text-[--color-slate]">{r.date}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-[--color-coral] text-[--color-coral]" />
                    ))}
                  </div>
                  <p className="text-sm text-[--color-slate] leading-relaxed">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
    </div>
  );
}
