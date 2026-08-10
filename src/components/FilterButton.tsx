import { SlidersHorizontal } from 'lucide-react';

interface FilterButtonProps {
  onClick?: () => void;
  active?: boolean;
  label?: string;
}

export default function FilterButton({ onClick, active, label = 'Filters' }: FilterButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-5 py-3.5 rounded-[16px] border font-semibold text-[15px] shrink-0 transition-colors ${
        active
          ? 'bg-[--color-olive] text-white border-[--color-olive]'
          : 'bg-white text-[--color-olive] border-[--color-hairline] hover:border-[--color-olive]/30'
      }`}
    >
      <SlidersHorizontal size={17} />
      {label}
    </button>
  );
}
