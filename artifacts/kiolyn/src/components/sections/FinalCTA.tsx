import { useState, type FormEvent } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

const demoLanguages = ["English", "日本語", "中文", "ไทย", "Tiếng Việt"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FinalCTA() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [language, setLanguage] = useState("English");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    // eslint-disable-next-line no-console
    console.log("Demo request:", { name: trimmedName, email: trimmedEmail });
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-40 md:py-48 text-[#1a1a2e]">
      {/* Soft pastel gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, #e3d6fb 0%, #dfe6f4 35%, #c5ebe2 70%, #9fdcd0 100%)",
        }}
      />

      {/* Subtle radial glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 60%)",
        }}
      />

      {/* Decorative flowing wave lines (bottom) */}
      <svg
        className="absolute inset-x-0 bottom-0 w-full h-[360px] pointer-events-none opacity-70"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="cta-wave-a" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#a7e3d8" stopOpacity="0" />
            <stop offset="50%" stopColor="#5fc7b8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#018B8F" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="cta-wave-b" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#c9b8f5" stopOpacity="0" />
            <stop offset="60%" stopColor="#8ed3c6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#018B8F" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {Array.from({ length: 14 }).map((_, i) => (
          <path
            key={`w-${i}`}
            d={`M0 ${260 + i * 4} C 240 ${220 + i * 6}, 540 ${320 + i * 3}, 820 ${250 + i * 5} S 1280 ${200 + i * 6}, 1440 ${240 + i * 4}`}
            fill="none"
            stroke={i % 2 === 0 ? "url(#cta-wave-a)" : "url(#cta-wave-b)"}
            strokeWidth="1"
            strokeLinecap="round"
            opacity={0.35 + (i % 5) * 0.08}
          />
        ))}
      </svg>

      {/* Decorative wave lines (top-left, lavender) */}
      <svg
        className="absolute left-0 top-0 h-[420px] w-[520px] pointer-events-none opacity-60"
        viewBox="0 0 520 420"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="cta-wave-c" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#b8a5ee" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#b8a5ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 10 }).map((_, i) => (
          <path
            key={`wl-${i}`}
            d={`M-20 ${80 + i * 12} C 120 ${40 + i * 14}, 260 ${160 + i * 8}, 420 ${110 + i * 12} S 560 ${60 + i * 14}, 600 ${100 + i * 12}`}
            fill="none"
            stroke="url(#cta-wave-c)"
            strokeWidth="1"
            opacity={0.4 + (i % 4) * 0.1}
          />
        ))}
      </svg>

      {/* Floating geometric shapes */}
      {/* Purple sphere — top left */}
      <div
        className="absolute pointer-events-none"
        style={{ left: "8%", top: "30%" }}
        aria-hidden
      >
        <div
          className="w-16 h-16 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #ffffff 0%, #d9c9f6 35%, #9b85d8 100%)",
            boxShadow:
              "0 18px 40px -10px rgba(120,90,200,0.35), inset -6px -8px 14px rgba(120,90,200,0.35)",
          }}
        />
      </div>

      {/* Teal hexagon — mid left */}
      <div
        className="absolute pointer-events-none"
        style={{ left: "7%", top: "62%" }}
        aria-hidden
      >
        <svg width="78" height="86" viewBox="0 0 78 86">
          <defs>
            <linearGradient id="cta-hex-teal" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#9adfd2" />
              <stop offset="100%" stopColor="#3fb3a3" />
            </linearGradient>
          </defs>
          <polygon
            points="39,4 74,22 74,64 39,82 4,64 4,22"
            fill="url(#cta-hex-teal)"
            stroke="#3fb3a3"
            strokeOpacity="0.35"
            strokeWidth="1"
            style={{ filter: "drop-shadow(0 14px 24px rgba(63,179,163,0.3))" }}
          />
        </svg>
      </div>

      {/* Large faded purple hexagon — top right */}
      <div
        className="absolute pointer-events-none"
        style={{ right: "10%", top: "20%" }}
        aria-hidden
      >
        <svg width="110" height="122" viewBox="0 0 110 122">
          <defs>
            <linearGradient id="cta-hex-purple" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#c8b8f0" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <polygon
            points="55,6 104,32 104,90 55,116 6,90 6,32"
            fill="url(#cta-hex-purple)"
            stroke="#b8a5ee"
            strokeOpacity="0.45"
            strokeWidth="1"
            style={{ filter: "drop-shadow(0 18px 30px rgba(150,120,220,0.25))" }}
          />
        </svg>
      </div>

      {/* Orange cube — mid right */}
      <div
        className="absolute pointer-events-none"
        style={{ right: "8%", top: "48%" }}
        aria-hidden
      >
        <svg width="92" height="96" viewBox="0 0 92 96">
          {/* top face */}
          <polygon points="46,4 86,24 46,44 6,24" fill="#fbcf9a" />
          {/* left face */}
          <polygon points="6,24 46,44 46,90 6,70" fill="#f0a268" />
          {/* right face */}
          <polygon points="86,24 46,44 46,90 86,70" fill="#dd8a4d" />
        </svg>
      </div>

      {/* Sparkle dots */}
      {[
        { l: "18%", t: "22%", s: 4 },
        { l: "32%", t: "70%", s: 3 },
        { l: "62%", t: "18%", s: 3 },
        { l: "80%", t: "70%", s: 4 },
        { l: "88%", t: "38%", s: 3 },
        { l: "12%", t: "82%", s: 3 },
        { l: "48%", t: "12%", s: 2 },
        { l: "70%", t: "82%", s: 3 },
      ].map((d, i) => (
        <div
          key={`sp-${i}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: d.l,
            top: d.t,
            width: d.s,
            height: d.s,
            background: "#ffffff",
            boxShadow: "0 0 8px rgba(255,255,255,0.95), 0 0 16px rgba(180,210,235,0.65)",
          }}
          aria-hidden
        />
      ))}

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <FadeIn>
            <span className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-[#018B8F]/25 text-xs font-medium tracking-[0.18em] uppercase text-[#018B8F] shadow-[0_4px_14px_-6px_rgba(1,139,143,0.25)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#018B8F]" />
              Get started
            </span>
          </FadeIn>

          <FadeIn delay={100}>
            <h2
              className="text-6xl md:text-8xl leading-[1.02] tracking-[0.01em] mb-8"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <span className="text-[#1a1a2e]">Elevate </span>
              <span className="text-[#018B8F]">your standard.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={200}>
            <p
              className="text-lg md:text-xl text-slate-600 font-light leading-relaxed mb-12 max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Join the vanguard of businesses that demand more from their software.
              Experience Kiolyn today.
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="relative w-full max-w-[420px]">
              <div
                className="absolute -inset-6 rounded-3xl pointer-events-none opacity-70"
                style={{
                  background:
                    "radial-gradient(circle, rgba(1,139,143,0.18) 0%, rgba(1,139,143,0) 70%)",
                  filter: "blur(24px)",
                }}
              />

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="final-cta-success"
                  className="relative rounded-2xl bg-white/90 backdrop-blur-md border border-[#018B8F]/25 px-6 py-7 text-center shadow-[0_18px_50px_-18px_rgba(1,139,143,0.3)]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#018B8F]/10 border border-[#018B8F]/25 text-[#018B8F]">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M3 8.5l3 3 7-7"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <p className="text-base font-semibold text-[#1a1a2e] mb-1">
                    Thanks! We'll contact you shortly.
                  </p>
                  <p className="text-[13px] text-slate-600">
                    We've received your request and will reach out soon.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  data-testid="final-cta-form"
                  className="relative flex flex-col gap-3"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <label className="sr-only" htmlFor="cta-name">
                    Full name
                  </label>
                  <input
                    id="cta-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError(null);
                    }}
                    data-testid="input-cta-name"
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-[15px] text-[#1a1a2e] placeholder:text-slate-400 shadow-[0_8px_22px_-12px_rgba(15,23,42,0.18)] outline-none transition-all duration-200 focus:border-[#018B8F] focus:ring-2 focus:ring-[#018B8F]/25"
                  />

                  <label className="sr-only" htmlFor="cta-email">
                    Email
                  </label>
                  <input
                    id="cta-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Work email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    data-testid="input-cta-email"
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-[15px] text-[#1a1a2e] placeholder:text-slate-400 shadow-[0_8px_22px_-12px_rgba(15,23,42,0.18)] outline-none transition-all duration-200 focus:border-[#018B8F] focus:ring-2 focus:ring-[#018B8F]/25"
                  />

                  <div
                    className="flex items-center justify-center gap-2.5 mt-1"
                    data-testid="cta-language-group"
                  >
                    <span className="text-[13px] text-slate-600">
                      Demo available in
                    </span>
                    <div className="relative">
                      <Globe
                        size={14}
                        strokeWidth={2}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#018B8F]"
                      />
                      <ChevronDown
                        size={14}
                        strokeWidth={2.25}
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#018B8F]"
                      />
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        data-testid="select-cta-language"
                        aria-label="Demo language"
                        className="h-10 appearance-none rounded-full border border-[#018B8F]/30 bg-white pl-9 pr-9 text-[14px] font-medium text-[#018B8F] shadow-[0_4px_14px_-8px_rgba(1,139,143,0.3)] transition-colors duration-200 hover:border-[#018B8F]/60 focus:border-[#018B8F] focus:outline-none focus:ring-2 focus:ring-[#018B8F]/25"
                      >
                        {demoLanguages.map((l) => (
                          <option key={l} value={l} className="text-foreground">
                            {l}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    data-testid="button-cta-submit"
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#018B8F] px-9 py-3.5 text-[15px] font-medium tracking-wide text-white shadow-[0_14px_36px_-12px_rgba(1,139,143,0.55)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#017174] hover:shadow-[0_20px_44px_-12px_rgba(1,139,143,0.7)]"
                  >
                    Request a Demo
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                      aria-hidden
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {error && (
                    <p
                      role="alert"
                      data-testid="final-cta-error"
                      className="text-[12.5px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mt-1"
                    >
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="mt-8 text-xs tracking-wider uppercase text-slate-500">
              No credit card required · Setup in minutes
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
