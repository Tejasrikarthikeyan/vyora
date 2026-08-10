import { useState } from 'react';
import { Package, Star, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

const statusColors: Record<string, string> = {
  Processing: 'bg-amber-50 text-amber-700',
  Shipped: 'bg-blue-50 text-blue-700',
  'Out for Delivery': 'bg-purple-50 text-purple-700',
  Delivered: 'bg-green-50 text-green-700',
  Cancelled: 'bg-red-50 text-red-700',
};

type Tab = 'orders' | 'reviews' | 'replacements';

export default function CustomerOrders() {
  const { orders } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('orders');

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'orders', label: 'My Orders', icon: <Package size={16} /> },
    { id: 'reviews', label: 'My Reviews', icon: <Star size={16} /> },
    { id: 'replacements', label: 'Replacements', icon: <RefreshCw size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-black text-deep-green mb-2">Customer Portal</h1>
        <p className="text-gray-500 font-medium mb-8">Track your orders and manage your account</p>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white/60 p-1.5 rounded-2xl border border-gray-100 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-terracotta text-white shadow-md shadow-terracotta/20'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <Package size={48} className="text-gray-200 mx-auto mb-4" />
                <p className="font-bold text-gray-400 text-lg">No orders yet</p>
                <p className="text-gray-400 text-sm mt-1">Shop our collection of handcrafted products.</p>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-sm text-gray-400 font-medium">Order ID</p>
                      <p className="font-black text-deep-green text-lg">#{order.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400 font-medium">{order.date}</p>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mt-1 ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.productId} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
                        <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-xl" />
                        <div className="flex-1">
                          <p className="font-bold text-deep-green text-sm">{item.name}</p>
                          <p className="text-xs text-gray-500">{item.artisanName}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-bold text-deep-green">₹{item.price}</p>
                          <p className="text-xs text-gray-400">× {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between">
                    <span className="font-medium text-gray-500">Total Amount</span>
                    <span className="font-black text-deep-green text-xl">₹{order.total}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
            <Star size={48} className="text-gray-200 mx-auto mb-4" />
            <p className="font-bold text-gray-400 text-lg">No reviews yet</p>
            <p className="text-gray-400 text-sm mt-1">Reviews from delivered orders will appear here.</p>
          </div>
        )}

        {activeTab === 'replacements' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
            <RefreshCw size={48} className="text-gray-200 mx-auto mb-4" />
            <p className="font-bold text-gray-400 text-lg">No replacement requests</p>
            <p className="text-gray-400 text-sm mt-1">You can request replacements from delivered orders.</p>
          </div>
        )}
      </div>
    </div>
  );
}
