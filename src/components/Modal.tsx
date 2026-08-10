import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export default function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[--color-olive]/40 backdrop-blur-[2px] animate-[fadeIn_0.2s_ease]"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-[24px] shadow-[--shadow-lift] w-full max-w-md p-6 reveal">
        <div className="flex items-center justify-between mb-4">
          {title && <h3 className="text-xl font-bold text-[--color-olive]">{title}</h3>}
          <button
            onClick={onClose}
            className="ml-auto text-[--color-slate] hover:text-[--color-olive] p-1 rounded-full hover:bg-[--color-olive]/5"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
