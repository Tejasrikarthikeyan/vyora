import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function SearchBar({ value, onChange, placeholder = 'Search...', className = '' }: SearchBarProps) {
  return (
    <div
      className={`flex items-center gap-3 bg-white border border-[--color-hairline] rounded-[18px] px-4 py-3.5 shadow-[--shadow-soft] focus-within:border-[--color-coral]/50 transition-colors ${className}`}
    >
      <Search size={19} className="text-[--color-slate] shrink-0" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none text-[--color-olive] placeholder:text-[--color-slate]/70 text-[15px]"
      />
    </div>
  );
}
