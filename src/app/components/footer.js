'use client';
import Link from "next/link";
import { FaAward, FaHeart, FaShieldAlt, FaCalendarCheck } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: "Primary Care", href: "/services" },
    { name: "Preventive Health", href: "/services" },
    { name: "Ongoing Care", href: "/services" },
  ];

  const quickLinks = [
    { name: "About the Physician", href: "/about" },
    { name: "Recognition", href: "/achievements" },
    { name: "Patient Stories", href: "/testimonials" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="bg-[#0f172a] text-white border-t border-slate-800 relative">
      <div className="fixed bottom-6 right-6 aspect-1/1 z-[60]">
        <Link
          href="/appointment"
          aria-label="View sample appointment information"
          className="aspect-1/1 relative flex items-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white px-5 py-4 rounded-full shadow-[0_10px_25px_-5px_rgba(37,99,235,0.4)] transition-all duration-300 active:scale-95"
        >
          <FaCalendarCheck className="text-xl" />
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold tracking-tight text-white">
                Dr. Jane Doe
              </h3>
              <p className="text-[10px] uppercase tracking-[0.3em] text-blue-500 font-bold">
                Fictional Sample Profile
              </p>
              <div className="w-10 h-1 bg-blue-600" />
            </div>

            <p className="text-sm text-slate-400 leading-relaxed font-light">
              This is a fictional portfolio template. The physician, biography, and practice details are placeholders and do not represent a real provider.
            </p>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
              Sample Services
            </h4>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.name}>
                  <Link href={service.href} className="text-sm text-slate-400 hover:text-blue-500 transition-colors flex items-center group">
                    <FiArrowRight className="mr-2 text-[10px] opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
              Information
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-blue-500 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
              Practice Details
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              No real address, phone number, email, or appointment service is associated with this sample profile.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Do not submit personal or health information through this demo.
            </p>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-slate-800/50">
          <div className="flex flex-wrap justify-between items-center gap-8">
            <div className="flex items-center gap-8 opacity-60">
              <div className="flex items-center space-x-2">
                <FaShieldAlt className="text-emerald-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Demo Content</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaAward className="text-blue-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Credentials Not Listed</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaHeart className="text-rose-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Sample Portfolio</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 font-medium tracking-wide">
              © {currentYear} Dr. Jane Doe. Fictional sample profile.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
