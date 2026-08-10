import { createContext, useContext, useReducer, useState, useEffect, type ReactNode } from 'react';
import type { Product, Order } from '../types';

interface CartItem {
  product: Product;
  quantity: number;
}

interface AppContextType {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  wishlist: Set<string>;
  toggleWishlist: (productId: string) => void;

  user: { name: string; email: string } | null;
  signIn: (email: string, pass: string) => void;
  signOut: () => void;

  orders: Order[];
  placeOrder: (cartItems: CartItem[]) => void;

  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

type CartAction =
  | { type: 'ADD'; product: Product; quantity: number }
  | { type: 'REMOVE'; productId: string }
  | { type: 'UPDATE'; productId: string; quantity: number }
  | { type: 'CLEAR' };

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'ADD': {
      const idx = state.findIndex((item) => item.product.id === action.product.id);
      if (idx >= 0) {
        const next = [...state];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + action.quantity };
        return next;
      }
      return [...state, { product: action.product, quantity: action.quantity }];
    }
    case 'REMOVE':
      return state.filter((item) => item.product.id !== action.productId);
    case 'UPDATE':
      if (action.quantity <= 0) {
        return state.filter((item) => item.product.id !== action.productId);
      }
      return state.map((item) =>
        item.product.id === action.productId ? { ...item, quantity: action.quantity } : item
      );
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, dispatchCart] = useReducer(cartReducer, [], () => {
    const saved = localStorage.getItem('vyora_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('vyora_cart', JSON.stringify(cart));
  }, [cart]);

  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [user, setUser] = useState<{ name: string; email: string } | null>(() => {
    return { name: 'Rahul Sharma', email: 'rahul@example.com' };
  });

  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-9482',
      total: 899,
      status: 'Delivered',
      date: '2026-02-15',
      items: [
        {
          productId: 'p2',
          name: 'Hand-Thrown Terracotta Water Pot',
          artisanName: 'Raghunath Prajapati',
          image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600',
          price: 899,
          quantity: 1,
        },
      ],
    },
  ]);

  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const addToCart = (product: Product, quantity = 1) => {
    dispatchCart({ type: 'ADD', product, quantity });
    showToast(`Added ${product.name} to cart`);
  };

  const removeFromCart = (productId: string) => {
    dispatchCart({ type: 'REMOVE', productId });
    showToast('Removed item from cart');
  };

  const updateQuantity = (productId: string, quantity: number) => {
    dispatchCart({ type: 'UPDATE', productId, quantity });
  };

  const clearCart = () => {
    dispatchCart({ type: 'CLEAR' });
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
        showToast('Removed from wishlist');
      } else {
        next.add(productId);
        showToast('Added to wishlist');
      }
      return next;
    });
  };

  const signIn = (email: string) => {
    setUser({ name: email.split('@')[0], email });
    showToast('Welcome back!');
  };

  const signOut = () => {
    setUser(null);
    showToast('Signed out');
  };

  const placeOrder = (cartItems: CartItem[]) => {
    const newOrder: Order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Processing',
      total: cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0) + 49,
      items: cartItems.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        artisanName: item.product.artisanName,
        image: item.product.images[0] || item.product.image || '',
        price: item.product.price,
        quantity: item.quantity,
      })),
    };
    setOrders([newOrder, ...orders]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        user,
        signIn,
        signOut,
        orders,
        placeOrder,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
