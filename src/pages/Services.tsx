import { motion } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';
import { SERVICES, getWhatsAppUrl } from '../constants';

export default function Services() {
  const bookingUrl = getWhatsAppUrl();

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <span className="uppercase tracking-[0.3em] text-sm font-medium mb-4 block text-brand-accent">Our Specialties</span>
          <h1 className="text-6xl md:text-7xl mb-8">Nail Services</h1>
          <p className="text-xl text-brand-muted leading-relaxed">
            Elevate your look with our professional range of nail treatments. Every service is a masterpiece of precision.
          </p>
        </div>

        <div className="grid gap-12">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center bg-white/50 p-8 md:p-16 rounded-[4rem] border border-brand-ink/5 luxury-shadow`}
            >
              <div className="w-full md:w-1/2 aspect-square md:aspect-[4/3] overflow-hidden rounded-[3rem]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-8">
                <h2 className="text-4xl md:text-5xl">{service.title}</h2>
                <p className="text-lg text-brand-muted leading-relaxed">
                   {service.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-brand-accent/10 rounded-full flex items-center justify-center">
                        <Check className="text-brand-accent" size={10} />
                      </div>
                      <span className="text-sm font-medium uppercase tracking-wider">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 flex items-center justify-between">
                  {/* <span className="text-2xl font-serif">{service.price}</span> */}
                  <a
                    href={bookingUrl}
                    className="px-10 py-5 bg-brand-ink text-white rounded-full font-bold uppercase tracking-widest hover:bg-brand-ink/90 transition-all flex items-center gap-2"
                  >
                    Book Now <Sparkles size={16} className="text-brand-accent" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
