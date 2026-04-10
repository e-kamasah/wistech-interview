import { ArrowRight } from "lucide-react";

const projects = [
  {
    tag: "Mobile App",
    title: "FinTech Mobile Platform",
    desc: "A revolutionary mobile banking solution with AI-powered financial insights",
    tags: ["React Native", "AI/ML", "Cloud"],
    accent: "#00ff9f",
    image:
      "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=700&q=80&auto=format&fit=crop",
    imageAlt: "Mobile banking app on smartphone",
  },
  {
    tag: "Web Application",
    title: "Healthcare Analytics Dashboard",
    desc: "Real-time patient data visualization and predictive analytics platform",
    tags: ["React", "D3.js", "Node.js"],
    accent: "#59c7f2",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80&auto=format&fit=crop",
    imageAlt: "Healthcare analytics dashboard",
  },
  {
    tag: "Full Stack",
    title: "E-Commerce Transformation",
    desc: "Scalable multi-vendor marketplace with advanced search and recommendations",
    tags: ["Next.js", "PostgreSQL", "AWS"],
    accent: "#00ff9f",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&q=80&auto=format&fit=crop",
    imageAlt: "E-commerce platform on laptop",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-500 text-sm font-medium mb-4 tracking-wide">
            Our Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-medium text-gray-900 mb-5">
            Featured Projects
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Discover how we've helped leading companies transform their digital
            presence
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Image area */}
              <div className="relative h-52 overflow-hidden bg-gray-100">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                {/* Dark overlay on hover for readability */}
                <div className="absolute inset-0 bg-[#050d1a]/20 group-hover:bg-[#050d1a]/10 transition-colors duration-300" />

                {/* Accent glow at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-16 opacity-40"
                  style={{
                    background: `linear-gradient(to top, ${project.accent}40, transparent)`,
                  }}
                />

                {/* Tag badge */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-gray-800 text-xs font-semibold backdrop-blur-sm shadow-sm">
                  {project.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 bg-white">
                <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-[#59c7f2] transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects button */}
        <div className="flex justify-center">
          <a
            href="/projects"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl border-2 border-[#59c7f2]/40 text-[#59c7f2] font-semibold text-sm hover:bg-[#59c7f2] hover:text-[#050d1a] hover:border-[#59c7f2] hover:shadow-lg hover:shadow-cyan-500/30 hover:scale-105 transition-all duration-300"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}