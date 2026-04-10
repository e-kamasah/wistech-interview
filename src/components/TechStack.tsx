const techs = [
  "React", "Node.js", "Python", "AWS", "Docker", "Kubernetes",
  "PostgreSQL", "MongoDB", "TypeScript", "GraphQL", "Flutter", "Firebase",
];

export default function TechStack() {
  return (
    <section className="py-24 bg-[#050d1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left visual */}
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-[#0c1a2e] to-[#050d1a] border border-white/5 flex items-center justify-center">
            <div className="absolute inset-0 opacity-15"
              style={{
                backgroundImage: `linear-gradient(rgba(89,199,242,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(89,199,242,0.3) 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            />
            {/* Hexagons decoration */}
            <div className="grid grid-cols-4 gap-3 p-8 opacity-40">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-lg border"
                  style={{
                    borderColor: i % 3 === 0 ? "#59c7f2" : i % 3 === 1 ? "#00ff9f" : "#ffffff20",
                    backgroundColor: i % 3 === 0 ? "#59c7f210" : i % 3 === 1 ? "#00ff9f10" : "transparent",
                  }}
                />
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#050d1a]/80 to-transparent" />
          </div>

          {/* Right content */}
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black text-white">Our Technology Stack</h2>
            <p className="text-gray-400 text-base leading-relaxed">
              We leverage the latest and most reliable technologies to build robust, scalable solutions that stand the test of time.
            </p>
            <div className="flex flex-wrap gap-3">
              {techs.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-gray-300 text-sm font-medium hover:border-[#59c7f2]/50 hover:text-[#59c7f2] hover:bg-[#59c7f2]/10 transition-all duration-200 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
