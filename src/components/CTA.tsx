import { Mail, ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-[#0c1a2e] to-[#050d1a]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full border border-[#59c7f2]/30 bg-[#59c7f2]/10 text-[#59c7f2] text-sm font-medium mb-6">
          Ready to Get Started?
        </span>
        <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
          Ready to Start Your Project?
        </h2>
        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Let's discuss how we can help transform your business with innovative technology solutions. Our team is ready to bring your vision to life.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:info@wistech.com.gh"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl border border-white/20 bg-white/10 text-white font-semibold text-base hover:bg-white/15 hover:border-white/30 transition-all duration-200 backdrop-blur-sm"
          >
            <Mail className="w-5 h-5" />
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#quote"
            id="quote"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-[#59c7f2] to-[#00ff9f] text-[#050d1a] font-bold text-base hover:shadow-2xl hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300"
          >
            Get Free Quote
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
