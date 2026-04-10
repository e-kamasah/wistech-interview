import { Rocket, ChevronDown, Sparkles } from "lucide-react";
import logoImage from "../assets/Wistech-Logo-header-02.webp";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050d1a]">
      {/* Animated background grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(89, 199, 242, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(89, 199, 242, 0.15) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[#59c7f2]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full bg-[#00ff9f]/8 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#59c7f2]/30 bg-[#59c7f2]/10 text-[#59c7f2] text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            Future Driven Software Development
          </div>

          <h1 className="text-3xl sm:text-6xl lg:text-7xl font-medium leading-[1.05] tracking-tight">
            <span className="text-white">Building </span>{" "}
            <span className="bg-gradient-to-r from-[#59c7f2] to-[#00ff9f] bg-clip-text text-transparent">
              Tomorrow's
            </span>
            <br />
            <span className="text-white">Technology</span>{" "}
            <span className="bg-gradient-to-r from-[#00ff9f] to-[#59c7f2] bg-clip-text text-transparent">
              Today
            </span>
          </h1>

          <p className="text-gray-400 text-lg sm:text-xl max-w-xl leading-relaxed">
            We power your digital growth with smart IT solutions, creative
            design, and expert support—helping you turn ideas into impactful
            results.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#quote"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#59c7f2] to-[#00ff9f] text-[#050d1a] font-bold text-base hover:shadow-2xl hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300"
            >
              Start Your Project
              <Rocket className="w-5 h-5" />
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 pt-4">
            {[
              { value: "250+", label: "Projects" },
              { value: "98%", label: "Satisfaction" },
              { value: "24/7", label: "Support" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-13 py-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <div className="text-2xl font-black text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[420px] lg:h-[420px]">
            {/* Outer spinning ring */}
            <div className="absolute inset-0 rounded-full border border-[#59c7f2]/20 animate-[spin_20s_linear_infinite]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#59c7f2] shadow-lg shadow-cyan-400/80" />
            </div>

            {/* Inner counter-spinning ring */}
            <div className="absolute inset-6 rounded-full border border-[#00ff9f]/20 animate-[spin_15s_linear_infinite_reverse]">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-[#00ff9f] shadow-lg shadow-green-400/80" />
            </div>

            {/* Center circle — Unsplash tech image with logo overlay */}
            <div className="absolute inset-12 rounded-full overflow-hidden border border-[#59c7f2]/20 shadow-2xl shadow-cyan-900/30">
              {/* Background tech image from Unsplash */}
              <img
                src="https://images.unsplash.com/photo-1744627049721-73c27008ad28?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Technology background"
                className="w-full h-full object-cover object-center"
              />
              {/* Dark overlay so logo reads clearly */}
              <div className="absolute inset-0 bg-[#050d1a]/60" />

              {/* Wistech logo centered on top */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4">
                <img
                  src={logoImage}
                  alt="Wistech Solutions"
                  className="w-4/5 object-contain"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
                <span className="text-[#59c7f2] text-xs font-semibold tracking-[0.3em] uppercase">
                  Accra, Ghana
                </span>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute bottom-8 right-4 sm:right-8 px-4 py-2.5 rounded-full bg-white/5 border border-[#00ff9f]/30 backdrop-blur-sm text-[#00ff9f] text-sm font-semibold flex items-center gap-2 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#00ff9f] animate-pulse" />
            Innovation First
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-[#59c7f2] transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}
