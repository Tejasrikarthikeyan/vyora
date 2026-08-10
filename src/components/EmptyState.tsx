import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-4 py-20 px-6 bg-white border border-[--color-hairline] rounded-[28px]">
      <div className="w-16 h-16 rounded-full bg-[--color-cream-soft] flex items-center justify-center text-[--color-coral]">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-[--color-olive]">{title}</h3>
        <p className="text-[--color-slate] text-sm mt-1.5 max-w-sm">{description}</p>
      </div>
      {action}
    </div>
  );
}
