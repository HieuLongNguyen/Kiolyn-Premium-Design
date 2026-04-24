import { FadeIn } from "@/components/ui/FadeIn";
import kioskImage from "@assets/image_1777025057839.png";

export function SelfServiceKiosk() {
  return (
    <section
      id="kiosk"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="container mx-auto px-6 md:px-12">
        <FadeIn>
          <div className="flex items-center justify-center">
            <img
              src={kioskImage}
              alt="Kiolyn self-service kiosk welcome screen"
              className="w-full max-w-[560px] h-auto object-contain block"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
