import { useMemo, useState } from 'react';
import { Package, RotateCcw, Star } from 'lucide-react';
import Sidebar, { type SidebarItem } from '../components/Sidebar';
import SearchBar from '../components/SearchBar';
import FilterButton from '../components/FilterButton';
import OrderCard from '../components/OrderCard';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import { useApp } from '../context/AppContext';

const sidebarItems: SidebarItem[] = [
  { key: 'orders', label: 'My Orders', icon: <Package size={17} /> },
  { key: 'reviews', label: 'My Reviews', icon: <Star size={17} /> },
  { key: 'replacements', label: 'Replacements', icon: <RotateCcw size={17} /> },
];

export default function MyOrders() {
  const { orders } = useApp();
  const [active, setActive] = useState('orders');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(
    () => orders.filter((o) => o.id.toLowerCase().includes(query.toLowerCase()) || o.items.some((i) => i.name.toLowerCase().includes(query.toLowerCase()))),
    [orders, query],
  );

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
      <div className="flex flex-col lg:flex-row gap-10">
        <Sidebar items={sidebarItems} active={active} onSelect={setActive} />

        <div className="flex-1 min-w-0">
          {active === 'orders' && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold">
                  <span className="text-[--color-olive]">Your </span>
                  <span className="text-[--color-coral]">Treasures</span>
                </h1>
                <div className="flex gap-3 w-full sm:w-auto">
                  <SearchBar value={query} onChange={setQuery} placeholder="Search orders..." className="flex-1 sm:w-72" />
                  <FilterButton />
                </div>
              </div>

              {loading ? (
                <LoadingState label="SYNCING YOUR COLLECTION..." />
              ) : filtered.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {filtered.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={<Package size={26} />}
                  title="No orders yet"
                  description="Your treasures will show up here once you place an order."
                  action={
                    <button
                      onClick={() => setLoading(true)}
                      className="text-sm text-[--color-coral] font-semibold"
                    >
                      Refresh
                    </button>
                  }
                />
              )}
            </>
          )}

          {active === 'reviews' && (
            <EmptyState
              icon={<Star size={26} />}
              title="No reviews yet"
              description="Reviews you write for delivered orders will appear here."
            />
          )}

          {active === 'replacements' && (
            <EmptyState
              icon={<RotateCcw size={26} />}
              title="No replacement requests"
              description="If something isn't right with an order, you can request a replacement from its details page."
            />
          )}
        </div>
      </div>
    </div>
  );
}
