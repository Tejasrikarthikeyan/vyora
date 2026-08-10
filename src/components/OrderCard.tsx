import type { Order } from '../types';

export default function OrderCard({ order }: { order: Order }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <div>
          <p className="text-xs text-gray-400 font-bold uppercase">Order #{order.id}</p>
          <p className="text-sm font-bold text-deep-green">{order.date}</p>
        </div>
        <span className="text-xs font-bold px-3 py-1 bg-terracotta/10 text-terracotta rounded-full">
          {order.status}
        </span>
      </div>
      <div className="space-y-3">
        {order.items.map((item) => (
          <div key={item.productId} className="flex gap-3">
            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
            <div>
              <p className="font-bold text-deep-green text-sm">{item.name}</p>
              <p className="text-xs text-gray-400">Qty: {item.quantity} × ₹{item.price}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between">
        <span className="text-sm font-semibold text-gray-500">Total</span>
        <span className="font-black text-deep-green">₹{order.total}</span>
      </div>
    </div>
  );
}
