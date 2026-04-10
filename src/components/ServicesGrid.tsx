import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Website Design",
    description:
      "We explore and define brand identities, creating visual styles that make companies stand out in their market with unique character and style.",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&q=80&auto=format&fit=crop",
    imageAlt: "Website design mockup on screen",
    size: "large", // tall left card
    accent: "#59c7f2",
  },
  {
    title: "Software Development",
    description:
      "Moving from design to development, we bring concepts to life online, creating websites and digital products that tell compelling brand stories.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&q=80&auto=format&fit=crop",
    imageAlt: "Code on screen",
    size: "medium",
    accent: "#59c7f2",
  },
  {
    title: "Graphic Design",
    description:
      "We craft distinctive visual identities and marketing materials that communicate your brand's personality and make lasting impressions.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Graphic design tools and artwork",
    size: "medium",
    accent: "#00ff9f",
  },
  {
    title: "IT Support",
    description:
      "Reliable, around-the-clock technical support and infrastructure management to keep your business running smoothly without interruption.",
    image:
      "https://images.unsplash.com/photo-1664382951070-70a6e4ef8ed0?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "IT support technician",
    size: "large",
    accent: "#00ff9f",
  },
  {
    title: "Digital Marketing",
    description:
      "We offer SEO, PPC, and email campaigns that increase your website's visibility, improve search rankings, and attract more customers.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80&auto=format&fit=crop",
    imageAlt: "Digital marketing analytics dashboard",
    size: "medium",
    accent: "#59c7f2",
  },
  {
    title: "Social Media Management",
    description:
      "Strategic social media presence management that builds your brand community, drives meaningful engagement, and grows your audience.",
    image:
      "https://images.unsplash.com/photo-1683721003111-070bcc053d8b?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Social media management on phone",
    size: "medium",
    accent: "#00ff9f",
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#f4f4f0" }}>
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="mb-10">
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4"
            style={{ background: "rgba(89,199,242,0.15)", color: "#0ea5c9" }}
          >
            What We Do
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Our Services
          </h2>
        </div>

          <div className="text-center mb-16">
         
         
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            End-to-end technology solutions designed to drive innovation and accelerate your digital transformation journey
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Row 1: Website Design (tall) + right column (Software Dev + Graphic Design stacked) */}
          <div className="flex flex-col gap-4">
            <ServiceCard service={services[0]} tall />
          </div>
          <div className="flex flex-col gap-4">
            <ServiceCard service={services[1]} />
            <ServiceCard service={services[2]} />
          </div>

          {/* Row 2: left column (IT Support + Digital Marketing stacked) + Social Media (tall) */}
          <div className="flex flex-col gap-4">
            <ServiceCard service={services[4]} />
            <ServiceCard service={services[5]} />
          </div>
          <div className="flex flex-col gap-4">
            <ServiceCard service={services[3]} tall />
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  tall = false,
}: {
  service: (typeof services)[0];
  tall?: boolean;
}) {
  return (
    <div
      className={`relative rounded-3xl overflow-hidden bg-white group cursor-pointer ${
        tall ? "flex-1" : ""
      }`}
      style={{
        minHeight: tall ? "520px" : "260px",
        border: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* Content */}
      <div className="relative z-10 p-7 flex flex-col h-full">
        <div className="mb-3">
          <h3
            className="text-2xl font-black text-gray-900 mb-2 leading-tight"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            {service.title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            {service.description}
          </p>
        </div>

        {/* Arrow button */}
        <div className="mt-4">
          <div
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 group-hover:scale-105"
            style={{
              background: service.accent === "#59c7f2"
                ? "rgba(89,199,242,0.12)"
                : "rgba(0,255,159,0.12)",
              color: service.accent === "#59c7f2" ? "#0ea5c9" : "#00a866",
            }}
          >
            Learn more
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Image — bottom of card */}
        <div className="mt-auto pt-5 flex items-end justify-center">
          <div
            className={`w-full rounded-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.02] ${
              tall ? "h-64 sm:h-72" : "h-32"
            }`}
          >
            <img
              src={service.image}
              alt={service.imageAlt}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Subtle accent line on top */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
        style={{ background: service.accent, opacity: 0.7 }}
      />
    </div>
  );
}
