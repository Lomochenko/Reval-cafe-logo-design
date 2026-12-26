import { useEffect } from 'react';
import { X } from 'lucide-react';
import { MockupAsset } from '../data/brand';
import { MockupImage } from './MockupImage';

interface LightboxModalProps {
  asset: MockupAsset | null;
  onClose: () => void;
}

export function LightboxModal({ asset, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!asset) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [asset]);

  if (!asset) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={asset.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1C1917]/88 backdrop-blur-[2px] p-4 sm:p-8 flex items-center justify-center modal-enter"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-full bg-[#FBF9F5] rounded-lg overflow-hidden shadow-2xl flex flex-col"
      >
        <div className="px-5 sm:px-6 py-3.5 border-b border-[#E2DBD2] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-[#1C1917] truncate">
              {asset.title}
            </h2>
            <p className="text-xs text-[#5C534E] truncate">
              {asset.detailLabel} · {asset.surfaceLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پیش‌نمایش"
            className="p-2 text-[#5C534E] hover:text-[#1C1917] hover:bg-[#F2EDE6] rounded-md transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 bg-[#1C1917]/5 flex items-center justify-center overflow-hidden p-3 sm:p-5">
          <div className="w-full max-h-[68vh] flex items-center justify-center">
            <MockupImage
              src={asset.src}
              alt={asset.title}
              fallbackTitle={asset.title}
              className="!object-contain max-h-[68vh] rounded-sm"
            />
          </div>
        </div>

        <div className="px-5 sm:px-6 py-3.5 border-t border-[#E2DBD2] bg-[#FBF9F5] flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
          <p className="text-xs sm:text-sm text-[#5C534E] leading-relaxed max-w-3xl">
            {asset.specNote}
          </p>
          <span className="text-xs text-[#6B0F1A] whitespace-nowrap shrink-0">
            برای بستن <span className="ltr-code font-mono">ESC</span> را بزنید
          </span>
        </div>
      </div>
    </div>
  );
}
