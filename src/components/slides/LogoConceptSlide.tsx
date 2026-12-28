import { FINAL_LOGO, LOGO_ANATOMY } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

export function LogoConceptSlide() {
  return (
    <SlideShell
      number="۰۳"
      chapter="طراحی"
      title="آناتومی لوگو"
      subtitle="ترکیب کاراکتر مصور و تایپوگرافی RE VAL."
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch lg:min-h-0">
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
                <p className="mt-1 text-sm leading-[1.8] text-[#5C534E]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-6 bg-[#6B0F1A] rounded-md p-6 sm:p-10 flex items-center justify-center min-h-[260px] lg:min-h-0 overflow-hidden">
          <div className="w-full h-full max-w-[380px] max-h-[280px] border border-dashed border-[#FAF6F0]/25 rounded-sm p-6 flex items-center justify-center overflow-hidden">
            <MaskedLogo
              src={FINAL_LOGO.src}
              alt="آناتومی نشان رسمی کافه روال"
              color="#FFFFFF"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
