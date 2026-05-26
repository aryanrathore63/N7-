'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#001014]/92 backdrop-blur-md border-b border-white/8' : 'bg-transparent'
      }`}
    >
      <div className="site-shell py-4 flex items-center justify-between">
        <a href="#" className="font-archivo font-semibold text-[16px] text-[#e9f4f9] tracking-normal">
          N7
        </a>

        <div className="hidden md:flex items-center gap-7 rounded-[4px] border border-white/20 bg-white/[0.03] px-7 py-2">
          <NavItem label="Solutions" hasDropdown />
          <NavItem label="Resources" hasDropdown />
          <NavItem label="About Us" />
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="n7-button border border-white/35 text-white hover:bg-white/10"
          >
            Contact Us
          </a>
        </div>

        <button
          className="md:hidden text-[#e9f4f9] p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-[#001820] border-y border-white/8 px-5 py-5 flex flex-col gap-4"
        >
          {['Solutions', 'Resources', 'About us'].map(item => (
            <a key={item} href="#" className="text-[#e9f4f9]/80 hover:text-[#e9f4f9] font-archivo text-sm">
              {item}
            </a>
          ))}
          <a href="#contact" className="n7-button btn-gradient text-white mt-2">
            Contact Us
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}

function NavItem({ label, hasDropdown }: { label: string; hasDropdown?: boolean }) {
  return (
    <a href="#" className="flex items-center gap-1 text-[#e9f4f9]/80 hover:text-[#e9f4f9] font-archivo text-[12px] transition-colors">
      {label}
      {hasDropdown && <ChevronDown size={12} className="opacity-60" />}
    </a>
  );
}
