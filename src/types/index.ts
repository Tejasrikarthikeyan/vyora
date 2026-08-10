export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  image?: string;
  images: string[];
  artisanId?: string;
  artisanName: string;
  village?: string;
  state?: string;
  rating: number;
  reviewCount: number;
  description: string;
  stock: number;
  organic?: boolean;
  handmade?: boolean;
  status?: string;
  unit?: string;
}

export interface Artisan {
  id: string;
  name: string;
  village: string;
  state: string;
  craft: string;
  story: string;
  yearsExperience: number;
  avatarSeed: string;
  image?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
  image: string;
  artisanName: string;
  village?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  artisanName: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  date: string;
  customerName?: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}
