import { FadeIn } from "@/components/ui/FadeIn";
import { Smartphone, CalendarCheck, Monitor, Users, BarChart3 } from "lucide-react";

const features = [
  {
    title: "Mobile Apps (iOS & Android)",
    desc: "Manage your business anytime, anywhere with powerful mobile apps built for speed, flexibility, and real-time control.",
    icon: <Smartphone size={28} strokeWidth={1.5} />,
  },
  {
    title: "Online Booking System",
    desc: "Allow customers to book seamlessly 24/7 with an intuitive scheduling system that reduces no-shows and saves time.",
    icon: <CalendarCheck size={28} strokeWidth={1.5} />,
  },
  {
    title: "Smart POS System",
    desc: "Handle payments effortlessly with a modern POS system designed for both in-store and online transactions.",
    icon: <Monitor size={28} strokeWidth={1.5} />,
  },
  {
    title: "Customer Management (CRM)",
    desc: "Track customer data, preferences, and history to deliver personalized experiences and build long-term relationships.",
    icon: <Users size={28} strokeWidth={1.5} />,
  },
  {
    title: "Analytics & Reporting",
    desc: "Gain real-time insights into your business performance with powerful analytics and data-driven reporting tools.",
    icon: <BarChart3 size={28} strokeWidth={1.5} />,
  },
];

export function Platform() {
  return (
    <section id="platform" className="py-32 bg-white text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-20">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.2] mb-6">
              Everything you need to run your business
            </h2>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              One platform. Full control.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature, i) => (
            <FadeIn key={i} delay={200 + i * 100} className="group cursor-pointer">
              <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-500 origin-left">
                {feature.icon}
              </div>
              <h3 className="text-xl font-medium mb-3">{feature.title}</h3>
              <p className="text-muted-foreground font-light leading-relaxed">
                {feature.desc}
              </p>
              <div className="mt-8 w-8 h-px bg-border group-hover:w-full transition-all duration-700 ease-out" />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
