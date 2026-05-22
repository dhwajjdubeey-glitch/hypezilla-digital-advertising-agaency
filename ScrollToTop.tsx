import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/utils";

const links = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={cn(
        "fixed top-4 inset-x-0 z-50 flex justify-center transition-all duration-500",
      )}
    >
      <div className={cn(
        "w-[calc(100%-2rem)] max-w-7xl mx-auto px-6 py-3 flex items-center justify-between rounded-[2rem] border transition-all duration-500 overflow-hidden relative",
        scrolled ? "bg-black/80 backdrop-blur-2xl border-primary/30 shadow-[0_0_30px_rgba(195,49,51,0.3)]" : "bg-black/40 backdrop-blur-xl border-white/10"
      )}>
        {/* Ambient background inside navbar */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 opacity-50 pointer-events-none" />
        
        <Link to="/" className="relative z-10 flex flex-col items-start gap-0 group my-1 sm:my-2 px-2 hover:scale-105 transition-transform">
          <div className="relative">
            {/* Top Left corner (Grey) */}
            <div className="absolute -top-1 -left-2 w-6 h-6 border-t-2 border-l-2 border-[#4f4f4f] opacity-80"></div>
            
            <div className="flex font-black text-2xl sm:text-3xl uppercase tracking-tighter leading-none mt-1">
              <span className="text-[#C33133]">HY</span>
              <span className="text-[#4f4f4f]">PE</span>
            </div>

            {/* Bottom Right corner (Red) with ZILLA text */}
            <div className="absolute -bottom-2 -right-3 flex items-end">
              <span className="bg-[#E3C35B] text-black text-[8px] sm:text-[9px] font-bold tracking-[0.2em] px-1 py-0.5 leading-none">ZILLA</span>
              <div className="w-3 h-2 border-b-2 border-r-2 border-[#C33133]"></div>
            </div>
          </div>
        </Link>

        {/* Desktop Links - Futuristic Tabs */}
        <div className="hidden md:flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-full relative z-10">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "relative px-5 py-2.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-colors z-10",
                  isActive ? "text-white" : "text-white/60 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-gradient-to-r from-primary/80 to-secondary/80 rounded-full shadow-[0_0_15px_rgba(195,49,51,0.5)] -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 font-heading tracking-[0.2em]">{link.name}</span>
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block relative z-10">
          <Link
            to="/contact"
            className="px-6 py-3 bg-white/10 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all glow-shadow-hover"
          >
            Start Project
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden relative z-10 text-white p-2 rounded-full bg-white/10"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed top-[-1rem] left-0 w-[100vw] h-[100vh] bg-black/95 z-[-1] flex flex-col items-center justify-center gap-8"
          >
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "font-heading text-3xl font-bold transition-colors",
                  location.pathname === link.path ? "text-secondary" : "text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="px-8 py-4 rounded-full font-bold text-lg bg-primary text-white mt-4 glow-shadow shadow-[0_0_30px_rgba(195,49,51,0.3)] transition-all"
            >
              Start Project
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
