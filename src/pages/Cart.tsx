import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useApp();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-soft-cream pt-32 flex flex-col items-center justify-center text-center px-6">
        <div className="w-24 h-24 bg-terracotta/10 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={40} className="text-terracotta" />
        </div>
        <h2 className="text-3xl font-bold text-deep-green mb-3">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Add some handcrafted treasures to your cart.</p>
        <Link to="/products">
          <Button size="lg" icon={ShoppingBag}>Browse Products</Button>
        </Link>
      </div>
    );
  }

  const shipping = 49;
  const total = cartTotal + shipping;

  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-screen-xl mx-auto px-6">
        <h1 className="text-4xl font-black text-deep-green mb-10">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(({ product, quantity }) => (
              <div key={product.id} className="bg-white rounded-2xl p-5 flex gap-5 border border-gray-100 shadow-sm">
                <Link to={`/products/${product.id}`} className="shrink-0">
                  <img
                    src={product.images[0] || product.image}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-terracotta uppercase tracking-wider">{product.artisanName}</p>
                  <Link to={`/products/${product.id}`}>
                    <h3 className="font-bold text-deep-green mt-0.5 hover:text-terracotta transition-colors">{product.name}</h3>
                  </Link>
                  <p className="font-black text-lg text-deep-green mt-1">₹{product.price}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors"
                    aria-label="Remove from cart"
                  >
                    <Trash2 size={18} />
                  </button>
                  <div className="flex items-center gap-2 bg-gray-50 rounded-xl border border-gray-100 p-1">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white transition"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm font-bold">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white transition"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm sticky top-28">
              <h2 className="text-xl font-bold text-deep-green mb-6">Order Summary</h2>
              <div className="space-y-4 text-sm font-medium text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-800">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-bold text-gray-800">₹{shipping}</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between text-base">
                  <span className="font-bold text-deep-green">Total</span>
                  <span className="font-black text-deep-green text-xl">₹{total}</span>
                </div>
              </div>
              <Button
                fullWidth
                size="lg"
                className="mt-6"
                icon={ArrowRight}
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </Button>
              <Link to="/products" className="block mt-4">
                <Button fullWidth variant="ghost" size="md">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
