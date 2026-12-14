import { Info, X } from 'lucide-react';

interface PlaceholderToastProps {
  label: string | null;
  onDismiss: () => void;
}

export function PlaceholderToast({ label, onDismiss }: PlaceholderToastProps) {
  if (!label) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 max-w-sm rounded-xl border border-[#C5A45B]/45 bg-white p-4 shadow-lg sm:right-6 sm:bottom-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FAF6EC] text-[#7E6325]">
          <Info className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-[#252B28]">
            {label} not yet configured
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#525B56]">
            Add your real link or file path in{' '}
            <code className="rounded bg-[#F7F8F6] px-1 py-0.5 font-mono text-[11px] text-[#477A65]">
              src/data/portfolio.ts
            </code>{' '}
            to activate this link.
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-[#858D88] transition-colors hover:bg-[#F7F8F6] hover:text-[#252B28]"
          aria-label="Dismiss notification"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
