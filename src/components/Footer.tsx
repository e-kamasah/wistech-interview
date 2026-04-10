import { Mail } from "lucide-react";
import { SiGithub, SiFacebook, SiX } from "react-icons/si";
import logoImage from '../assets/Wistech-Logo-header-02.webp'

const links = {
  Services: ["Web Development", "Mobile Apps", "Cloud Solutions", "Consulting"],
  Company: ["About Us", "Careers", "Blog", "Contact"],
};

export default function Footer() {
  return (
    <footer className="bg-[#030810] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="inline-flex items-center mb-4">
              <img
                src={logoImage}
                alt="Wistech Solutions"
                className="h-9 w-auto object-contain"
                style={{ filter: "brightness(100) invert(0)" }}
              />
            </a>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Transforming ideas into digital reality with innovative software solutions from Accra, Ghana.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white font-semibold text-sm mb-4">{group}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-[#59c7f2] text-sm transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Connect</h4>
            <div className="flex gap-3">
              {[
                { icon: SiGithub, href: "#" },
                { icon: SiFacebook, href: "#" },
                { icon: SiX, href: "#" },
                { icon: Mail, href: "mailto:info@wistech.com.gh" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#59c7f2] hover:border-[#59c7f2]/30 hover:bg-[#59c7f2]/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-gray-600 text-sm">© 2026 Wistech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}