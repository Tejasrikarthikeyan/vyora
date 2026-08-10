import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../types';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  const isWishlisted = wishlist.has(product.id);

  return (
    <div className="group bg-white border border-gray-100 rounded-[1.5rem] overflow-hidden hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300">
      <Link to={`/products/${product.id}`} className="block relative overflow-hidden aspect-[4/5]">
        <img
          src={product.images[0] || product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-[1.07] transition-transform duration-500"
          loading="lazy"
        />
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-md hover:scale-110 transition-transform"
          aria-label="Toggle wishlist"
        >
          <Heart
            size={17}
            className={isWishlisted ? 'fill-terracotta text-terracotta' : 'text-gray-400'}
          />
        </button>
        {product.compareAtPrice && (
          <span className="absolute top-3.5 left-3.5 bg-olive-green text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
            SALE
          </span>
        )}
        {product.organic && (
          <span className="absolute bottom-3.5 left-3.5 bg-emerald-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-sm">
            Organic
          </span>
        )}
      </Link>

      <div className="p-4">
        <p className="text-[11px] font-bold tracking-[0.12em] text-terracotta uppercase mb-1">
          {product.artisanName}{product.village ? ` · ${product.village}` : ''}
        </p>
        <Link to={`/products/${product.id}`}>
          <h3 className="font-bold text-deep-green leading-snug line-clamp-2 hover:text-terracotta transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mt-1.5">
          <Star size={13} className="fill-amber-400 text-amber-400" />
          <span className="text-xs font-semibold text-deep-green">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviewCount})</span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-baseline gap-1.5">
            <span className="font-extrabold text-deep-green text-lg">₹{product.price}</span>
            {product.compareAtPrice && (
              <span className="text-xs text-gray-400 line-through">₹{product.compareAtPrice}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="w-10 h-10 rounded-[14px] bg-terracotta/10 text-terracotta flex items-center justify-center hover:bg-terracotta hover:text-white transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingBag size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
