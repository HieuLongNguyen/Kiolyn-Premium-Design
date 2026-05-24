import { useState } from "react";
import { Phone, X } from "lucide-react";

const PHONE_DISPLAY = "415 335 2000";
const PHONE_TEL = "+14153352000";

export function FloatingPhone() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="fixed right-4 bottom-4 md:right-7 md:bottom-7 z-[100] flex flex-col items-end gap-3"
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "max(1rem, env(safe-area-inset-bottom))",
      }}
    >
      {open && (
        <div
          role="dialog"
          aria-label="Contact us"
          className="w-[min(260px,calc(100vw-2rem))] rounded-2xl bg-white shadow-[0_20px_60px_-15px_rgba(15,23,42,0.25),0_8px_24px_-12px_rgba(15,23,42,0.15)] border border-slate-200/80 p-5 animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <p className="text-[13px] font-semibold text-slate-900 leading-tight">
                Need help?
              </p>
              <p className="text-[12px] text-slate-500 mt-0.5 leading-snug">
                Call our team — we're here for you.
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="shrink-0 -mr-1 -mt-1 w-7 h-7 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors"
            >
              <X size={15} strokeWidth={2.2} />
            </button>
          </div>
          <a
            href={`tel:${PHONE_TEL}`}
            className="flex items-center gap-3 rounded-xl bg-[#018B8F]/5 hover:bg-[#018B8F]/10 border border-[#018B8F]/15 px-3.5 py-3 transition-colors group"
          >
            <span className="w-9 h-9 rounded-full bg-[#018B8F] flex items-center justify-center text-white shrink-0">
              <Phone size={16} strokeWidth={2.2} />
            </span>
            <span className="flex flex-col min-w-0">
              <span className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                Call us
              </span>
              <span className="text-[15px] font-bold text-[#018B8F] leading-tight group-hover:underline">
                {PHONE_DISPLAY}
              </span>
            </span>
          </a>
          <p className="text-[11px] text-slate-400 mt-3 text-center">
            Mon–Fri, 8am–6pm PT
          </p>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close contact" : "Call us"}
        aria-expanded={open}
        className="relative w-14 h-14 md:w-[60px] md:h-[60px] rounded-full bg-[#018B8F] text-white shadow-[0_12px_28px_-8px_rgba(1,139,143,0.55),0_6px_16px_-6px_rgba(15,23,42,0.25)] hover:shadow-[0_18px_36px_-10px_rgba(1,139,143,0.6),0_8px_20px_-6px_rgba(15,23,42,0.3)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-250 flex items-center justify-center"
      >
        {!open && (
          <>
            <span className="absolute inset-0 rounded-full bg-[#018B8F]/40 animate-ping" />
            <span className="absolute inset-0 rounded-full ring-2 ring-[#018B8F]/30" />
          </>
        )}
        {open ? (
          <X size={22} strokeWidth={2.2} className="relative" />
        ) : (
          <Phone size={22} strokeWidth={2.2} className="relative" />
        )}
      </button>
    </div>
  );
}
