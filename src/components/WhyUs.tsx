import { Users, Rocket, Award, Target, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Expert Instructors",
    desc: "Work with top industry professionals who bring years of real-world experience, providing the latest tools, techniques, and insights to solve your challenges.",
  },
  {
    icon: Award,
    title: "Career-Boost Certified",
    desc: "Our solutions are highly regarded across industries, helping you enhance your operations, gain competitive recognition, and open doors to new business opportunities.",
  },
  {
    icon: Target,
    title: "100+ High Impact Projects",
    desc: "Wistech has delivered over 100 successful projects spanning web development, data solutions, and cybersecurity — providing practical, results-driven outcomes.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-500 text-xs font-semibold tracking-widest uppercase mb-4">
            WHY CHOOSE US
          </span>
          <h2 className="text-4xl sm:text-5xl font-medium text-gray-900 max-w-xl">
            Why <span className="text-[#59c7f2]">Wistech</span> is The Right Choice for You
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left two cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.slice(0, 2).map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#59c7f2]/30 hover:shadow-md transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-gray-200 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-gray-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-3">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}

            {/* Bottom card — spans full width on sm */}
            <div className="sm:col-span-2 p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#59c7f2]/30 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-gray-200 flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-gray-600" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">{features[2].title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-lg">{features[2].desc}</p>
            </div>
          </div>

          {/* Right CTA card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0c2444] to-[#050d1a] p-8 flex flex-col justify-between min-h-[300px]">
            <div>
              <div className="w-12 h-12 rounded-xl border border-[#59c7f2]/30 bg-[#59c7f2]/10 flex items-center justify-center mb-6">
                <Rocket className="w-6 h-6 text-[#59c7f2]" />
              </div>
              <h3 className="font-black text-white text-2xl leading-tight mb-4">
                Flexible Learning Schedules
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                At Wistech, we understand the importance of balancing tech adoption with a busy business. Our consulting and development services are designed to fit your timeline.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Whether you're a startup or an enterprise, we customize our approach to fit your needs.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#00ff9f] text-[#050d1a] font-bold text-sm hover:bg-[#00e88e] hover:shadow-lg hover:shadow-green-400/30 transition-all duration-200"
            >
              Get Free Consultation
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
