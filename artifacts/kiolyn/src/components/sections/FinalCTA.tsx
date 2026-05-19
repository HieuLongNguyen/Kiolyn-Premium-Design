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
    <section id="contact" className="relative overflow-hidden py-40 md:py-48 text-white">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #014e50 0%, #018B8F 50%, #14b8a6 100%)",
        }}
      />
      <div className="absolute inset-0 opacity-[0.07] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 60%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <FadeIn>
            <span className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-medium tracking-[0.18em] uppercase text-white/85">
              <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
              Get started
            </span>
          </FadeIn>

          <FadeIn delay={100}>
            <h2
              className="text-6xl md:text-8xl leading-[1.02] tracking-[0.01em] mb-8"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Elevate your standard.
            </h2>
          </FadeIn>

          <FadeIn delay={200}>
            <p
              className="text-lg md:text-xl text-white/85 font-light leading-relaxed mb-12 max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Join the vanguard of businesses that demand more from their software.
              Experience Kiolyn today.
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="relative w-full max-w-[420px]">
              <div
                className="absolute -inset-6 rounded-3xl pointer-events-none opacity-60"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 70%)",
                  filter: "blur(24px)",
                }}
              />

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="final-cta-success"
                  className="relative rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/20 px-6 py-7 text-center"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 border border-white/25">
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
                  <p className="text-base font-semibold text-white mb-1">
                    Thanks! We'll contact you shortly.
                  </p>
                  <p className="text-[13px] text-white/70">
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
                    className="w-full rounded-xl bg-white/95 border border-white/30 px-4 py-3 text-[15px] text-foreground placeholder:text-black/40 shadow-[0_4px_18px_-8px_rgba(0,0,0,0.25)] outline-none transition-all duration-200 focus:bg-white focus:border-white focus:ring-2 focus:ring-white/40"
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
                    className="w-full rounded-xl bg-white/95 border border-white/30 px-4 py-3 text-[15px] text-foreground placeholder:text-black/40 shadow-[0_4px_18px_-8px_rgba(0,0,0,0.25)] outline-none transition-all duration-200 focus:bg-white focus:border-white focus:ring-2 focus:ring-white/40"
                  />

                  <button
                    type="submit"
                    data-testid="button-cta-submit"
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-9 py-3.5 text-[15px] font-medium tracking-wide text-[#014e50] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.4)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)] hover:bg-white/95"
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
                      className="text-[12.5px] text-white/95 bg-red-500/30 border border-red-200/30 rounded-lg px-3 py-2 mt-1"
                    >
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="mt-8 text-xs tracking-wider uppercase text-white/55">
              No credit card required · Setup in minutes
            </p>
          </FadeIn>

          <FadeIn delay={450}>
            <div
              className="mt-8 inline-flex items-center gap-2.5"
              data-testid="cta-language-group"
            >
              <span
                className="text-[13px] text-white/70"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Demo available in
              </span>
              <div className="relative">
                <Globe
                  size={14}
                  strokeWidth={2}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/80"
                />
                <ChevronDown
                  size={14}
                  strokeWidth={2.25}
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-white/70"
                />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  data-testid="select-cta-language"
                  aria-label="Demo language"
                  className="h-10 appearance-none rounded-full border border-white/25 bg-white/10 pl-9 pr-9 text-[14px] font-medium text-white backdrop-blur-md transition-colors duration-200 hover:border-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {demoLanguages.map((l) => (
                    <option key={l} value={l} className="text-foreground">
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
