import { FadeIn } from "@/components/ui/FadeIn";
import kioskImage from "@assets/image_1777025057839.png";

export function SelfServiceKiosk() {
  return (
    <section
      id="kiosk"
      className="relative py-24 md:py-32 bg-[#f7f8fa] overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(1,139,143,0.05),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_75%,rgba(1,139,143,0.04),transparent_55%)]" />

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <FadeIn>
          <div className="relative flex items-center justify-center">
            <div
              className="absolute inset-0 -m-8 rounded-[3rem] pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(1,139,143,0.12) 0%, rgba(1,139,143,0) 65%)",
                filter: "blur(30px)",
              }}
            />
            <img
              src={kioskImage}
              alt="Kiolyn self-service kiosk welcome screen"
              className="relative w-full max-w-[560px] h-auto object-contain block"
              style={{
                filter: "drop-shadow(0 30px 50px rgba(0,0,0,0.18))",
              }}
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
