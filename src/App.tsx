import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import BookingPopup from './components/BookingPopup';
import Home from './pages/Home';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import { Phone, Instagram, MapPin, Clock, Sparkles } from 'lucide-react';
import { getWhatsAppUrl, BUSINESS_HOURS } from './constants';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const bookingUrl = getWhatsAppUrl();

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <BookingPopup />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* FOOTER */}
        <footer className="py-20 border-t border-brand-ink/5 bg-brand-cream mt-auto">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12 mb-16">
              <div className="md:col-span-1">
                <a href="/" className="text-3xl font-serif tracking-widest uppercase font-bold block mb-6">
                  Only1Lugard
                </a>
                <p className="text-brand-muted leading-relaxed">
                  Crafting excellence and confidence through luxury nail designs. Tailored sets for the bold and the classy.
                </p>
              </div>
              
              <div>
                <h4 className="uppercase tracking-[0.2em] text-sm font-bold mb-6">Explore</h4>
                <ul className="space-y-4">
                  <li><a href="/services" className="text-brand-muted hover:text-brand-ink transition-colors uppercase tracking-widest text-[10px] font-bold">Services</a></li>
                  <li><a href="/pricing" className="text-brand-muted hover:text-brand-ink transition-colors uppercase tracking-widest text-[10px] font-bold">Pricing</a></li>
                  <li><a href="/about" className="text-brand-muted hover:text-brand-ink transition-colors uppercase tracking-widest text-[10px] font-bold">About Us</a></li>
                  <li><a href="/contact" className="text-brand-muted hover:text-brand-ink transition-colors uppercase tracking-widest text-[10px] font-bold">Book Appointment</a></li>
                </ul>
              </div>

              <div>
                <h4 className="uppercase tracking-[0.2em] text-sm font-bold mb-6">Contact</h4>
                <div className="space-y-4">
                  <a href={bookingUrl} className="flex items-center gap-3 text-brand-muted hover:text-brand-ink transition-colors text-sm font-medium">
                    <Phone size={16} /> WhatsApp Booking
                  </a>
                  <div className="flex items-center gap-3 text-brand-muted text-sm font-medium">
                    <Instagram size={16} /> @Only1Lugard
                  </div>
                  <div className="flex items-start gap-3 text-brand-muted text-sm font-medium">
                    <MapPin size={16} className="mt-1" /> <span>Lagos, Nigeria</span>
                  </div>
                  <div className="flex items-center gap-3 text-brand-muted text-sm font-medium">
                    <Clock size={16} /> <span>{BUSINESS_HOURS}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="uppercase tracking-[0.2em] text-sm font-bold mb-6">Newsletter</h4>
                <p className="text-[10px] text-brand-muted mb-4 uppercase tracking-[0.2em] font-bold">Get trends and offers</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="bg-white border-0 rounded-2xl px-4 py-3 flex-1 focus:ring-1 focus:ring-brand-accent outline-none text-sm luxury-shadow"
                  />
                  <button className="bg-brand-ink text-brand-accent p-3 rounded-2xl luxury-shadow flex items-center justify-center hover:bg-brand-accent hover:text-brand-ink transition-colors">
                    <Sparkles size={18} />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-brand-ink/5">
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted">
                © {new Date().getFullYear()} Only1Lugard Luxury Nails. All Rights Reserved.
              </p>
              <div className="flex gap-8">
                <a href="#" className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-muted hover:text-brand-ink transition-colors">Privacy</a>
                <a href="#" className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-muted hover:text-brand-ink transition-colors">Terms</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
