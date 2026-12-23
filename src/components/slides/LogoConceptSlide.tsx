import { useState } from 'react';
import { LOGO_ANATOMY, LOGO_OPTIONS } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

export function LogoConceptSlide() {
  const [previewKey, setPreviewKey] = useState<'option-a' | 'option-b'>('option-a');
  const activeOption = LOGO_OPTIONS[previewKey];

  return (
    <SlideShell
      number="۰۳"
      chapter="فلسفه طراحی"
      title="ایده و آناتومی طراحی لوگو"
      subtitle="چرا به‌جای نشان‌های انتزاعی یا دانه قهوه، یک کاراکتر تصویرسازی‌شده در کنار تایپوگرافی RE VAL طراحی شده است؟"
      action={
        <div
          role="tablist"
          aria-label="انتخاب اتود برای بررسی ساختار"
          className="inline-flex items-center p-1 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md"
        >
          <button
            role="tab"
            aria-selected={previewKey === 'option-a'}
            type="button"
            onClick={() => setPreviewKey('option-a')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
              previewKey === 'option-a'
                ? 'bg-[#FBF9F5] text-[#6B0F1A] shadow-xs'
                : 'text-[#5C534E] hover:text-[#1C1917]'
            }`}
          >
            اتود الف
          </button>
          <button
            role="tab"
            aria-selected={previewKey === 'option-b'}
            type="button"
            onClick={() => setPreviewKey('option-b')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
              previewKey === 'option-b'
                ? 'bg-[#FBF9F5] text-[#6B0F1A] shadow-xs'
                : 'text-[#5C534E] hover:text-[#1C1917]'
            }`}
          >
            اتود ب
          </button>
        </div>
      }
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-0">
        <div className="lg:col-span-6 flex flex-col justify-center divide-y divide-[#E2DBD2]">
          {LOGO_ANATOMY.map((item) => (
            <div key={item.number} className="py-5 first:pt-0 last:pb-0 flex gap-4 sm:gap-5">
              <span className="text-sm font-bold text-[#6B0F1A] tabular-nums pt-0.5 shrink-0">
                {item.number}
              </span>
              <div>
                <p className="text-xs text-[#6B0F1A] font-medium mb-1">{item.label}</p>
                <h2 className="text-base sm:text-lg font-bold text-[#1C1917]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-[1.8] text-[#5C534E]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-6 bg-[#6B0F1A] rounded-md p-6 sm:p-10 flex flex-col justify-between items-center text-center text-[#FAF6F0] min-h-[280px]">
          <div className="w-full flex items-center justify-between text-xs text-[#E6CDD0]">
            <span>{activeOption.code} · {activeOption.title}</span>
            <span>ساختار دو‌بخشی (نشان + نوشتار)</span>
          </div>

          <div className="relative my-6 w-full max-w-[360px] flex-1 flex items-center justify-center">
            <div className="relative w-full aspect-[4/3] border border-dashed border-[#FAF6F0]/25 rounded-sm p-6 flex items-center justify-center">
              <MaskedLogo
                src={activeOption.src}
                alt={`${activeOption.code}: ${activeOption.title}`}
                color="#FFFFFF"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>

          <p className="text-xs text-[#E6CDD0] leading-relaxed max-w-md">
            هر دو اتود بر پایه یک سیستم هندسی واحد بنا شده‌اند تا مقایسه میان دو شخصیت، کاملاً منصفانه و تنها متمرکز بر حس و لحن برند باشد.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}
