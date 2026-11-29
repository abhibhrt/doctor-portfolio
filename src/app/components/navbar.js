"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  FiMenu,
  FiX,
  FiPhone,
  FiShield,
  FiHome, FiHeart, FiStar, FiUser, FiAward,
  FiPhoneOutgoing,
  FiCalendar
} from "react-icons/fi";
import { HiOutlineCalendar } from "react-icons/hi";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/", icon: FiHome },
    { name: "Clinical Services", href: "/services", icon: FiHeart },
    { name: "Patient Stories", href: "/testimonials", icon: FiStar },
    { name: "Professional Profile", href: "/about", icon: FiUser },
    { name: "Recognition", href: "/achievements", icon: FiAward },
    { name: "Contact Now", href: "/contact", icon: FiPhoneOutgoing },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`bg-white w-full fixed top-0 z-[100] transition-all duration-700 ${isScrolled
            ? "border-b border-slate-100 py-3 shadow-sm"
            : "py-6"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">

            {/* Clinical Branding */}
            <Link href="/" className="flex items-center group">
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-slate-900 text-white text-sm font-bold tracking-widest">
                JD
              </div>
              <div className="flex flex-col border-l border-slate-100 pl-5">
                <span className="text-[15px] font-black text-slate-900 tracking-tighter uppercase leading-none">
                  Dr. Jane Doe
                </span>
                <div className="flex items-center mt-1.5">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2 animate-pulse" />
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">
                    Sample Physician Profile
                  </span>
                </div>
              </div>
            </Link>

            {/* Precision Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 relative group flex flex-col items-center ${isActive ? "text-blue-600" : "text-slate-500 hover:text-slate-900"
                      }`}
                  >
                    <link.icon className={`w-5 h-5 mb-1 ${isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-900"}`} />
                    {/* Active Line Indicator */}
                    <span className={`absolute bottom-[-8px] h-[3px] bg-blue-600 transition-all duration-300 ${isActive ? "w-full left-0" : "w-0 left-1/2 group-hover:w-full group-hover:left-0"}`} />
                  </Link>
                );
              })}
            </div>

            {/* Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link
                href="/appointment"
                className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 border border-slate-900 px-5 py-2.5 rounded-sm hover:bg-slate-900 hover:text-white transition-all duration-500"
              >
                <HiOutlineCalendar className="text-sm" />
                <span>Appointment Info</span>
              </Link>

              <Link
                href="/contact"
                className="bg-blue-600 text-white px-6 py-3 rounded-sm text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-900 transition-all duration-500 flex items-center space-x-3 shadow-lg shadow-blue-600/20"
              >
                <FiPhone className="animate-bounce-slow" />
                <span>Practice Info</span>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <div className="lg:hidden flex items-center space-x-4">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-slate-900"
              >
                {isMobileMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Clinical Overlay */}
        <div className={`lg:hidden fixed inset-0 top-[72px] backdrop-blur-2xl z-[101] transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${isMobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`} >
          <div className="p-10 flex flex-col h-full overflow-y-auto">
            <div className="space-y-1 mb-10">
              <p className="text-[9px] font-black text-blue-600 tracking-[0.4em] uppercase">Navigation Menu</p>
              <div className="h-0.5 w-12 bg-slate-900" />
            </div>

            <div className="flex flex-col space-y-8">
              {links.map((link, index) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{ transitionDelay: `${index * 50}ms` }}
                    className={`text-2xl font-bold tracking-tighter flex items-center justify-between group transition-all duration-500 ${isMobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
                      } ${isActive ? "text-blue-600" : "text-slate-900"}`}
                  >
                    <div className="flex items-center">
                      {isActive && <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 animate-pulse" />}
                      <span>{link.name}</span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className={`pt-10 border-t border-slate-100 mt-auto transition-all duration-700 delay-300 ${isMobileMenuOpen ? "opacity-100" : "opacity-0"}`}>
              <div className="flex items-center space-x-3 text-slate-400 mb-6">
                <FiShield />
                <span className="text-[10px] font-bold uppercase tracking-widest">Fictional demo profile</span>
              </div>
              <Link
                href="/appointment"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center space-x-3 w-full bg-slate-900 text-white py-5 rounded-sm font-black text-xs uppercase tracking-[0.3em]"
              >
                <FiCalendar />
                <span>Appointment Info</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Dynamic Spacer */}
      <div className={`${isScrolled ? "h-[64px]" : "h-[96px]"} transition-all duration-700`}></div>
    </>
  );
}