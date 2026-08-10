import { Bell } from 'lucide-react';

const notifications = [
  { id: 1, title: 'New Order Received', desc: 'Customer ordered Raw Bastar Forest Honey', time: '10 mins ago', type: 'order' },
  { id: 2, title: 'Weekly Payout Processed', desc: '₹14,500 transferred to your bank account', time: '2 hours ago', type: 'payment' },
  { id: 3, title: 'AI Price Tip', desc: 'Demand for terracotta pots is up 25% this week!', time: '1 day ago', type: 'ai' },
];

export default function SellerNotifications() {
  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-black text-deep-green mb-2">Notifications</h1>
        <p className="text-gray-500 font-medium mb-8">Stay updated on your orders and payouts</p>

        <div className="space-y-4">
          {notifications.map((n) => (
            <div key={n.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-terracotta/10 text-terracotta rounded-xl flex items-center justify-center shrink-0">
                <Bell size={20} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-deep-green text-base">{n.title}</h3>
                  <span className="text-xs text-gray-400 font-medium">{n.time}</span>
                </div>
                <p className="text-gray-500 text-sm font-medium mt-1">{n.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
