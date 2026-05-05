import { motion } from 'motion/react';
import { Sparkles, Star, Check, Clock } from 'lucide-react';
import { SERVICES, TESTIMONIALS, getWhatsAppUrl } from '../constants';

export default function Home() {
  const bookingUrl = getWhatsAppUrl();

  return (
    <div className="pt-20">
      {/* HERO SECTION */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=2574&auto=format&fit=crop"
            alt="Luxury Nails Hero"
            className="w-full h-full object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-cream via-transparent to-brand-cream" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="uppercase tracking-[0.3em] text-sm font-medium mb-4 block text-brand-accent">Excellence in every stroke</span>
            <h1 className="text-6xl md:text-8xl mb-8 leading-tight">
              Luxury Nails That <br /> <span className="italic">Speak</span> Before You Do
            </h1>
            <p className="text-lg md:text-xl text-brand-muted mb-10 max-w-2xl mx-auto">
              Flawless, long-lasting nail designs tailored to your style. Clean, classy, and bold — just the way you like it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={bookingUrl}
                className="px-10 py-5 bg-brand-ink text-white rounded-full font-bold uppercase tracking-widest hover:bg-brand-ink/90 transition-all transform hover:scale-105 shadow-xl"
              >
                Book Now
              </a>
              <a
                href={bookingUrl}
                className="px-10 py-5 border border-brand-ink rounded-full font-bold uppercase tracking-widest hover:bg-brand-ink hover:text-white transition-all transform hover:scale-105"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="py-12 border-y border-brand-ink/5 bg-white/50">
        <div className="container mx-auto px-6 overflow-hidden">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-2">
              <Star className="text-brand-accent fill-brand-accent" size={16} />
              <span className="text-xs uppercase tracking-widest font-bold">5-Star Rated Nail Technician</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="text-brand-accent" size={16} />
              <span className="text-xs uppercase tracking-widest font-bold">200+ Happy Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="text-brand-accent" size={16} />
              <span className="text-xs uppercase tracking-widest font-bold">100% Hygienic Tools</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="text-brand-accent" size={16} />
              <span className="text-xs uppercase tracking-widest font-bold">Trendy & Custom Designs</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 bg-white/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="uppercase tracking-widest text-sm text-brand-accent font-bold mb-4 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl">Premium Services</h2>
            </div>
            <a href="/services" className="text-sm uppercase tracking-widest font-bold border-b-2 border-brand-ink pb-1 hover:text-brand-accent transition-colors">
              View All Services
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-brand-cream rounded-3xl p-8 luxury-shadow border border-transparent hover:border-brand-accent/20 transition-all cursor-pointer"
              >
                <div className="mb-6 overflow-hidden rounded-2xl h-48 bg-brand-ink/5">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-2xl mb-2">{service.title}</h3>
                <p className="text-brand-muted mb-6 text-sm leading-relaxed">
                  {service.description}
                </p>
                <a
                   href={bookingUrl}
                   className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold group-hover:text-brand-accent transition-colors"
                >
                  Book This Service <Sparkles size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl md:text-6xl mb-6">Real Clients. Real Results.</h2>
            <p className="text-brand-muted text-lg max-w-2xl mx-auto">
              Every set is crafted with precision and style. Your nails deserve attention — and we deliver it.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
             {[1,2,3,4].map((i) => (
               <motion.div
                 key={i}
                 whileHover={{ scale: 1.02 }}
                 className={`aspect-square overflow-hidden rounded-3xl ${i % 2 === 0 ? 'mt-8' : ''}`}
               >
                 <img
                   src={`https://images.unsplash.com/photo-1600007183804-61c470ac5ee3?q=80&w=2574&auto=format&fit=crop&sig=${i}`}
                   alt="Nail Art Portfolio"
                   className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                   referrerPolicy="no-referrer"
                 />
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white/40 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-4">Loved by Clients</h2>
            <div className="flex justify-center gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-brand-accent fill-brand-accent" />)}
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="p-10 bg-brand-cream rounded-[2.5rem] border border-brand-ink/5 luxury-shadow relative"
              >
                <p className="text-xl font-serif italic mb-8 relative z-10 leading-relaxed text-brand-ink md:h-24">
                  “{t.text}”
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-accent text-brand-ink rounded-full flex items-center justify-center font-bold">
                    {t.name[0]}
                  </div>
                  <span className="font-bold uppercase tracking-widest text-xs">— {t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* URGENCY SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto rounded-[3rem] bg-brand-ink text-white p-12 md:p-24 text-center overflow-hidden relative">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-brand-accent/30 rounded-full mb-8">
              <Clock size={14} className="text-brand-accent" />
              <span className="text-xs uppercase tracking-widest text-brand-accent font-bold">Limited Slots Available Daily</span>
            </div>
            <h2 className="text-5xl md:text-7xl mb-6 leading-tight">Ready to Upgrade <br /> Your Nails?</h2>
            <p className="text-xl text-white/70 mb-12 max-w-xl mx-auto leading-relaxed">
              Don’t wait till it’s fully booked. Book your appointment now and step out with confidence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href={bookingUrl}
                className="px-12 py-6 bg-brand-accent text-brand-ink rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-all"
              >
                Secure Your Slot Now
              </a>
              <a
                href={bookingUrl}
                className="px-12 py-6 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-bold uppercase tracking-widest hover:bg-white/20 transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
