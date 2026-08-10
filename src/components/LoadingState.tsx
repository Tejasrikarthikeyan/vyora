export default function LoadingState({ label = 'LOADING...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-24 text-center">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-4 border-[--color-coral-light]" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[--color-coral] animate-spin" />
      </div>
      <p className="text-xs font-bold tracking-[0.18em] text-[--color-slate]">{label}</p>
    </div>
  );
}
