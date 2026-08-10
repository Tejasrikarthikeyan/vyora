import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, CreditCard, ChevronRight } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

type Step = 'address' | 'payment' | 'confirm';

export default function Checkout() {
  const { cart, cartTotal, clearCart, placeOrder, user } = useApp();
  const [step, setStep] = useState<Step>('address');
  const [placed, setPlaced] = useState(false);

  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: '',
    pincode: '',
    line1: '',
    city: '',
    state: '',
  });

  const [payment, setPayment] = useState<'upi' | 'cod'>('upi');

  const shipping = 49;
  const total = cartTotal + shipping;

  if (cart.length === 0 && !placed) {
    return (
      <div className="min-h-screen bg-soft-cream pt-32 flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-3xl font-bold text-deep-green mb-3">Your cart is empty</h2>
        <Link to="/products">
          <Button size="lg" className="mt-4">Browse Products</Button>
        </Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="min-h-screen bg-soft-cream pt-32 flex flex-col items-center justify-center text-center px-6">
        <div className="w-28 h-28 bg-green-50 rounded-full flex items-center justify-center mb-6 shadow-lg">
          <CheckCircle2 size={56} className="text-green-500" />
        </div>
        <h1 className="text-4xl font-black text-deep-green mb-3">Order Placed!</h1>
        <p className="text-gray-500 text-lg font-medium mb-8">
          Thank you for supporting rural artisans. Your order is being processed.
        </p>
        <div className="flex gap-4">
          <Link to="/customer/orders">
            <Button size="lg">View My Orders</Button>
          </Link>
          <Link to="/products">
            <Button variant="outline" size="lg">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  const steps: { id: Step; label: string; icon: React.ReactNode }[] = [
    { id: 'address', label: 'Address', icon: <MapPin size={16} /> },
    { id: 'payment', label: 'Payment', icon: <CreditCard size={16} /> },
    { id: 'confirm', label: 'Confirm', icon: <CheckCircle2 size={16} /> },
  ];

  const stepIndex = steps.findIndex((s) => s.id === step);

  const handlePlaceOrder = () => {
    placeOrder(cart);
    clearCart();
    setPlaced(true);
  };

  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-black text-deep-green mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  i <= stepIndex
                    ? 'bg-terracotta text-white shadow-md shadow-terracotta/30'
                    : 'bg-white text-gray-400 border border-gray-100'
                }`}
                onClick={() => i < stepIndex && setStep(s.id)}
              >
                {s.icon}
                {s.label}
              </button>
              {i < steps.length - 1 && (
                <ChevronRight size={16} className="text-gray-300" />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Step Content */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            {step === 'address' && (
              <>
                <h2 className="text-xl font-bold text-deep-green flex items-center gap-2">
                  <MapPin size={20} className="text-terracotta" /> Delivery Address
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-sm font-semibold text-gray-600 mb-1 block">Full Name</label>
                    <input
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                      value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 mb-1 block">Phone</label>
                    <input
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 mb-1 block">Pincode</label>
                    <input
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                      value={address.pincode}
                      onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                      placeholder="400001"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-sm font-semibold text-gray-600 mb-1 block">Address Line</label>
                    <input
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                      value={address.line1}
                      onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                      placeholder="Flat/House No, Street Name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 mb-1 block">City</label>
                    <input
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      placeholder="Mumbai"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 mb-1 block">State</label>
                    <input
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                      placeholder="Maharashtra"
                    />
                  </div>
                </div>
                <Button fullWidth size="lg" onClick={() => setStep('payment')}>Continue to Payment</Button>
              </>
            )}

            {step === 'payment' && (
              <>
                <h2 className="text-xl font-bold text-deep-green flex items-center gap-2">
                  <CreditCard size={20} className="text-terracotta" /> Payment Method
                </h2>
                <div className="space-y-3">
                  {[
                    { value: 'upi', label: 'UPI / Net Banking', desc: 'Pay securely using your UPI ID or Net Banking' },
                    { value: 'cod', label: 'Cash on Delivery', desc: 'Pay in cash when your order arrives' },
                  ].map((method) => (
                    <label
                      key={method.value}
                      className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        payment === method.value
                          ? 'border-terracotta bg-terracotta/5'
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.value}
                        checked={payment === method.value}
                        onChange={() => setPayment(method.value as 'upi' | 'cod')}
                        className="mt-1 accent-terracotta"
                      />
                      <div>
                        <p className="font-bold text-deep-green">{method.label}</p>
                        <p className="text-sm text-gray-500 font-medium">{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3 mt-2">
                  <Button variant="outline" onClick={() => setStep('address')}>Back</Button>
                  <Button fullWidth size="lg" onClick={() => setStep('confirm')}>Review Order</Button>
                </div>
              </>
            )}

            {step === 'confirm' && (
              <>
                <h2 className="text-xl font-bold text-deep-green flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-terracotta" /> Review & Confirm
                </h2>
                <div className="space-y-3">
                  {cart.map(({ product, quantity }) => (
                    <div key={product.id} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
                      <img src={product.images[0] || product.image} alt={product.name} className="w-14 h-14 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="font-bold text-deep-green text-sm">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.artisanName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-deep-green text-sm">₹{product.price}</p>
                        <p className="text-xs text-gray-400">Qty: {quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-terracotta/5 rounded-xl p-4 text-sm space-y-1">
                  <div className="flex justify-between"><span className="text-gray-500">Delivery to</span><span className="font-bold text-deep-green">{address.city || 'Your Address'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Payment</span><span className="font-bold text-deep-green capitalize">{payment === 'upi' ? 'UPI / Net Banking' : 'Cash on Delivery'}</span></div>
                </div>
                <div className="flex gap-3 mt-2">
                  <Button variant="outline" onClick={() => setStep('payment')}>Back</Button>
                  <Button fullWidth size="lg" onClick={handlePlaceOrder}>Place Order · ₹{total}</Button>
                </div>
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm self-start sticky top-28">
            <h2 className="text-lg font-bold text-deep-green mb-5">Order Summary</h2>
            <div className="space-y-3 text-sm font-medium text-gray-600">
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between">
                  <span className="line-clamp-1 flex-1 pr-2">{product.name} × {quantity}</span>
                  <span className="font-bold text-gray-800 shrink-0">₹{product.price * quantity}</span>
                </div>
              ))}
              <div className="pt-3 border-t border-gray-100 flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-gray-800">₹{shipping}</span>
              </div>
              <div className="pt-3 border-t border-gray-100 flex justify-between text-base">
                <span className="font-bold text-deep-green">Total</span>
                <span className="font-black text-deep-green text-xl">₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
