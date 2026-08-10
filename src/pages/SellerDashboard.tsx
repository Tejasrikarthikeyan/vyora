import { Package, ShoppingBag, TrendingUp, Bell, Bot, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const menuItems = [
  { icon: TrendingUp, label: 'Dashboard', path: '/seller/dashboard' },
  { icon: ShoppingBag, label: 'My Products', path: '/seller/products' },
  { icon: Package, label: 'Orders', path: '/seller/orders' },
  { icon: Bot, label: 'AI Assistant', path: '/seller/assistant' },
  { icon: Bell, label: 'Notifications', path: '/seller/notifications' },
  { icon: User, label: 'Profile', path: '/seller/profile' },
];

export default function SellerDashboard() {
  const { orders, user } = useApp();
  const location = useLocation();

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const stats = [
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, sub: 'All time', color: 'bg-terracotta/10 text-terracotta' },
    { label: 'Total Orders', value: orders.length, sub: 'Pending + fulfilled', color: 'bg-blue-50 text-blue-600' },
    { label: 'Products Listed', value: 4, sub: 'Active listings', color: 'bg-green-50 text-green-600' },
    { label: 'Avg. Rating', value: '4.9', sub: 'Customer reviews', color: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="min-h-screen bg-soft-cream flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-deep-green text-white sticky top-0 h-screen pt-24">
        <div className="px-6 pb-6 border-b border-white/10">
          <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-1">Seller Portal</p>
          <p className="font-bold truncate">{user?.name || 'Artisan Shop'}</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map(({ icon: Icon, label, path }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-terracotta text-white'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon size={18} />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pt-28 pb-20 px-6 lg:px-10 overflow-auto">
        <h1 className="text-4xl font-black text-deep-green mb-2">Dashboard</h1>
        <p className="text-gray-500 font-medium mb-8">Welcome back, {user?.name || 'Artisan'}!</p>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <p className="text-sm font-semibold text-gray-500 mb-1">{stat.label}</p>
              <p className={`text-3xl font-black rounded-lg px-2 py-0.5 inline-block ${stat.color} mb-1`}>{stat.value}</p>
              <p className="text-xs text-gray-400 font-medium">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-deep-green">Recent Orders</h2>
            <Link to="/seller/orders" className="text-sm text-terracotta font-bold hover:underline">View All</Link>
          </div>
          {orders.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No orders yet</p>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 3).map((order) => (
                <div key={order.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <img
                    src={order.items[0]?.image}
                    alt={order.items[0]?.name}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-bold text-deep-green text-sm">#{order.id}</p>
                    <p className="text-xs text-gray-500">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-deep-green">₹{order.total}</p>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      order.status === 'Delivered' ? 'bg-green-50 text-green-700' :
                      order.status === 'Processing' ? 'bg-amber-50 text-amber-700' :
                      'bg-blue-50 text-blue-700'
                    }`}>{order.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: 'Add New Product', desc: 'List a handcrafted item', path: '/seller/products/add', color: 'bg-terracotta' },
            { label: 'AI Price Estimator', desc: 'Get smart pricing suggestions', path: '/seller/assistant', color: 'bg-deep-green' },
            { label: 'View All Orders', desc: 'Track fulfillment status', path: '/seller/orders', color: 'bg-olive-green' },
          ].map((action, i) => (
            <Link key={i} to={action.path} className={`${action.color} text-white rounded-2xl p-6 hover:opacity-90 transition-opacity`}>
              <p className="font-bold text-lg mb-1">{action.label}</p>
              <p className="text-sm text-white/70">{action.desc}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
