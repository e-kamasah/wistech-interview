import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    stars: 5,
    text: "Wistech transformed our vision into a scalable platform that exceeded all expectations. Their expertise and dedication are unmatched.",
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc",
  },
  {
    stars: 5,
    text: "Working with Wistech was a game-changer. They delivered a robust solution on time and continue to provide exceptional support.",
    name: "Michael Chen",
    role: "CTO, DataFlow Systems",
  },
  {
    stars: 5,
    text: "The team's technical prowess and creative problem-solving helped us launch our product ahead of schedule. Highly recommended!",
    name: "Emily Rodriguez",
    role: "Product Manager, CloudVenture",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#050d1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-400 text-sm font-medium mb-4 tracking-wide">
            Client Success Stories
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-5">What Our Clients Say</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Don't just take our word for it — hear from the companies we've helped succeed
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-[#59c7f2]/30 hover:bg-white/8 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-gray-600 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="border-t border-white/10 pt-5">
                <div className="font-bold text-white text-sm">{t.name}</div>
                <div className="text-gray-500 text-xs mt-0.5">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
