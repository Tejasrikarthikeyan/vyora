import type { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white border border-[--color-hairline] rounded-[28px] p-8 hover:-translate-y-1 hover:shadow-[--shadow-lift] transition-all duration-300">
      <div className="w-12 h-12 rounded-2xl bg-[--color-coral-light] text-[--color-coral-dark] flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="font-bold text-lg text-[--color-olive] mb-2">{title}</h3>
      <p className="text-[--color-slate] text-[15px] leading-relaxed">{description}</p>
    </div>
  );
}
