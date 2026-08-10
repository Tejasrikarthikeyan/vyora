import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toast } = useApp();

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[100] w-[min(360px,calc(100vw-2.5rem))]">
      <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl shadow-xl px-4 py-3.5 animate-in slide-in-from-bottom-3 fade-in duration-300">
        <CheckCircle2 size={18} className="text-green-500 shrink-0" />
        <p className="text-sm text-deep-green flex-1 font-semibold">{toast}</p>
      </div>
    </div>
  );
}
