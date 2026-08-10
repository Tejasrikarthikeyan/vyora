import type { ReactNode } from 'react';

export interface SidebarItem {
  key: string;
  label: string;
  icon: ReactNode;
}

interface SidebarProps {
  items: SidebarItem[];
  active: string;
  onSelect: (key: string) => void;
  footer?: ReactNode;
}

export default function Sidebar({ items, active, onSelect, footer }: SidebarProps) {
  return (
    <aside className="w-full lg:w-56 shrink-0">
      {/* "Seller Hub" header — desktop only */}
      <p className="hidden lg:block text-[--color-coral] font-extrabold text-lg tracking-tight mb-4 px-1">
        Seller Hub
      </p>

      <nav className="flex lg:flex-col gap-1.5 overflow-x-auto scrollbar-none bg-white lg:bg-transparent border lg:border-0 border-[--color-hairline] rounded-[20px] lg:rounded-none p-2 lg:p-0">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => onSelect(item.key)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-[12px] text-sm font-medium whitespace-nowrap transition-colors ${
              active === item.key
                ? 'bg-[--color-coral-light] text-[--color-coral]'
                : 'text-[#6B7280] hover:bg-[--color-cream-soft]'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      {/* "LOGGED IN AS" label + footer — desktop only */}
      <div className="hidden lg:block mt-auto pt-6 border-t border-[--color-hairline] mt-8">
        <p className="text-[10px] font-bold tracking-widest text-[--color-slate] mb-1 px-4 uppercase">
          Logged In As
        </p>
        <p className="text-sm font-bold text-[--color-olive] px-4 mb-3">Active Seller</p>
        {footer && <div>{footer}</div>}
      </div>
    </aside>
  );
}
