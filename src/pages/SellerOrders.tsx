import { Package } from 'lucide-react';
import { useApp } from '../context/AppContext';

const statusColors: Record<string, string> = {
  Processing: 'bg-amber-50 text-amber-700',
  Shipped: 'bg-blue-50 text-blue-700',
  'Out for Delivery': 'bg-purple-50 text-purple-700',
  Delivered: 'bg-green-50 text-green-700',
  Cancelled: 'bg-red-50 text-red-700',
};

export default function SellerOrders() {
  const { orders } = useApp();

  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-4xl font-black text-deep-green mb-2">Seller Orders</h1>
        <p className="text-gray-500 font-medium mb-8">Track and manage all customer orders</p>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
            <Package size={48} className="text-gray-200 mx-auto mb-4" />
            <p className="font-bold text-gray-400 text-lg">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-sm text-gray-400 font-medium">Order ID</p>
                    <p className="font-black text-deep-green text-lg">#{order.id}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-400 font-medium">{order.date}</span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${statusColors[order.status]}`}>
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
                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-sm text-gray-500 font-medium">Order Total</span>
                  <span className="font-black text-deep-green text-xl">₹{order.total}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
