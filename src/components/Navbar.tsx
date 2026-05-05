import { useState } from 'react';
import { Menu, X, Instagram, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { getWhatsAppUrl } from '../constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] glass-nav h-20 flex items-center px-6 md:px-12">
      <div className="flex-1 flex items-center">
        <Link to="/" className="text-2xl font-serif tracking-widest uppercase font-bold" id="navbar-logo">
          Only1Lugard
        </Link>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            className={`text-xs uppercase tracking-[0.2em] transition-all font-bold relative group ${
              isActive(link.href) ? 'text-brand-accent' : 'hover:text-brand-accent'
            }`}
          >
            {link.name}
            <span className={`absolute -bottom-1 left-0 w-0 h-px bg-brand-accent transition-all group-hover:w-full ${isActive(link.href) ? 'w-full' : ''}`} />
          </Link>
        ))}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-black bg-brand-ink text-white px-6 py-2.5 rounded-full hover:bg-brand-accent hover:text-brand-ink transition-all shadow-lg"
          id="nav-whatsapp-link"
        >
          <Phone size={14} /> WhatsApp
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-2"
        onClick={() => setIsOpen(!isOpen)}
        id="mobile-menu-toggle"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 bg-brand-cream z-[110] flex flex-col p-8"
            id="mobile-menu-drawer"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="text-2xl font-serif tracking-widest uppercase font-bold">Only1Lugard</span>
              <button className="p-2" onClick={() => setIsOpen(false)} id="close-mobile-menu">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-5xl font-serif transition-colors ${isActive(link.href) ? 'text-brand-accent' : ''}`}
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-brand-ink/10 my-4" />
              <div className="flex flex-col gap-6">
                 <p className="uppercase tracking-[0.3em] text-[10px] font-bold text-brand-muted">Find us on</p>
                 <div className="flex gap-4">
                  <a href="#" className="p-4 bg-brand-ink text-brand-accent rounded-2xl luxury-shadow"><Instagram size={24} /></a>
                  <a href={getWhatsAppUrl()} className="p-4 bg-brand-ink text-brand-accent rounded-2xl luxury-shadow flex-1 flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-sm">
                    <Phone size={20} /> WhatsApp
                  </a>
                 </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
