import { CheckCircle2 } from "lucide-react";
import logoImage from '../assets/Wistech-Logo-header-02.webp'

const highlights = [
  "15+ years of industry expertise",
  "Award-winning development team",
  "Agile methodology & rapid delivery",
  "24/7 support & maintenance",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gray-200 text-gray-500 text-sm font-medium tracking-wide">
              About Wistech
            </span>
            <p className="text-gray-700 text-lg leading-relaxed">
              Founded with a vision to bridge the gap between technology and
              business success, Wistech has been at the forefront of digital
              innovation in Ghana and across Africa for over a decade.
            </p>
            <p className="text-gray-500 text-base leading-relaxed">
              Our team of experienced developers, designers, and strategists
              work collaboratively to deliver solutions that not only meet but
              exceed expectations. We believe in building long-term partnerships
              with our clients, ensuring their success in an ever-evolving
              digital landscape.
            </p>

            <ul className="space-y-3 pt-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-gray-700 text-sm font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-[#59c7f2]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: real image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden h-80 sm:h-96 lg:h-[420px] shadow-2xl shadow-cyan-900/10">
              {/* Unsplash team/office photo */}
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop"
                alt="Wistech team collaborating"
                className="w-full h-full object-cover object-center"
              />

              {/* Subtle dark gradient at the bottom so the stat card sits cleanly */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050d1a]/50 via-transparent to-transparent" />

              {/* Corner accent overlays — kept from original */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#59c7f2]/20 to-transparent rounded-bl-full" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#00ff9f]/15 to-transparent rounded-tr-full" />

              {/* Logo watermark bottom-right */}
              <div className="absolute bottom-4 right-4">
                <img
                  src={logoImage}
                  alt="Wistech"
                  className="h-7 w-auto object-contain opacity-80"
                  style={{ filter: "brightness(10) invert(0)" }}
                />
              </div>
            </div>

            {/* Floating stat card — unchanged */}
            <div className="absolute -bottom-5 -left-5 px-6 py-4 bg-white rounded-xl shadow-xl border border-gray-100">
              <div className="text-3xl font-black bg-gradient-to-r from-[#59c7f2] to-[#00ff9f] bg-clip-text text-transparent">
                10+
              </div>
              <div className="text-gray-500 text-xs font-medium mt-0.5">
                Years in Business
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}