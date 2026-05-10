export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading';

interface ToastProps {
  message: string;
  type?: ToastType;
}

export default function Toast({ message, type = 'info' }: ToastProps) {
  const base = 'rounded-3xl border px-5 py-3 text-sm shadow-xl shadow-black/30 flex items-center gap-3';
  let colors = 'border-sky-400/20 bg-sky-500/10 text-sky-200'; // info
  
  if (type === 'success') colors = 'border-emerald-400/20 bg-emerald-500/10 text-emerald-200';
  else if (type === 'error') colors = 'border-rose-400/20 bg-rose-500/10 text-rose-200';
  else if (type === 'warning') colors = 'border-amber-400/20 bg-amber-500/10 text-amber-200';
  else if (type === 'loading') colors = 'border-slate-400/20 bg-slate-500/10 text-slate-200';

  return (
    <div className={`${base} ${colors}`}>
      {type === 'loading' && (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {message}
    </div>
  );
}
