import { motion } from 'motion/react';
import { Phone, Mail, Instagram, Clock, MapPin, Send } from 'lucide-react';
import { getWhatsAppUrl, BUSINESS_HOURS } from '../constants';

export default function Contact() {
  const bookingUrl = getWhatsAppUrl();

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <span className="uppercase tracking-[0.3em] text-sm font-medium mb-4 block text-brand-accent">Get in Touch</span>
            <h1 className="text-6xl md:text-7xl mb-8 leading-tight">Book Your Appointment</h1>
            <p className="text-xl text-brand-muted mb-12 leading-relaxed">
              Fill in your details and secure your slot. Or chat instantly on WhatsApp for faster booking.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-brand-ink text-brand-accent rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-1">Business Hours</h4>
                  <p className="text-brand-muted">{BUSINESS_HOURS}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-brand-ink text-brand-accent rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-1">Our Location</h4>
                  <p className="text-brand-muted">Lagos, Nigeria (Private Studio)</p>
                </div>
              </div>

              <div className="flex gap-8 pt-8">
                <a href={bookingUrl} className="w-14 h-14 bg-brand-cream border border-brand-ink/10 rounded-full flex items-center justify-center hover:bg-brand-accent transition-colors luxury-shadow">
                  <Phone size={20} />
                </a>
                <a href="#" className="w-14 h-14 bg-brand-cream border border-brand-ink/10 rounded-full flex items-center justify-center hover:bg-brand-accent transition-colors luxury-shadow">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-14 h-14 bg-brand-cream border border-brand-ink/10 rounded-full flex items-center justify-center hover:bg-brand-accent transition-colors luxury-shadow">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             className="bg-white p-12 rounded-[4rem] luxury-shadow border border-brand-ink/5"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold ml-2">Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-brand-cream/50 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-accent outline-none font-medium"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold ml-2">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Your Phone Number"
                  className="w-full bg-brand-cream/50 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-accent outline-none font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold ml-2">Service</label>
                <select className="w-full bg-brand-cream/50 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-accent outline-none font-medium appearance-none">
                  <option>Select a Service</option>
                  <option>Acrylic Nails</option>
                  <option>Gel Nails</option>
                  <option>Pedicure</option>
                  <option>Custom Nail Art</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold ml-2">Preferred Date</label>
                  <input
                    type="date"
                    className="w-full bg-brand-cream/50 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-accent outline-none font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold ml-2">Time</label>
                  <input
                    type="time"
                    className="w-full bg-brand-cream/50 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-accent outline-none font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-brand-ink text-white rounded-full font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-brand-ink transition-all flex items-center justify-center gap-3 mt-8 shadow-xl"
              >
                Book Appointment <Send size={18} />
              </button>
              
              <p className="text-center text-xs text-brand-muted font-medium py-2">
                Or <a href={bookingUrl} className="text-brand-ink border-b border-brand-ink pb-px hover:text-brand-accent hover:border-brand-accent transition-colors">chat instantly on WhatsApp</a>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
