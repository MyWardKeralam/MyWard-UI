import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useWardStore } from '../../store/useWardStore';

export function ToastBanner() {
  const toastMessage = useWardStore((s) => s.toastMessage);
  const clearToast = useWardStore((s) => s.clearToast);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(clearToast, 3200);
    return () => clearTimeout(timer);
  }, [toastMessage, clearToast]);

  if (!toastMessage) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4">
      <div className="pointer-events-auto flex max-w-sm items-center gap-2 rounded-full bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADE80]" />
        <span>{toastMessage}</span>
        <button
          type="button"
          onClick={clearToast}
          aria-label="Dismiss notification"
          className="ml-1 rounded-full p-0.5 text-slate-400 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
