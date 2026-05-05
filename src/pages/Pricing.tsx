import { motion } from 'motion/react';
import { Check, Sparkles, Phone } from 'lucide-react';
import { getWhatsAppUrl } from '../constants';

export default function Pricing() {
  const packages = [
    {
      name: "Basic Package",
      description: "Simple & clean designs",
      details: ["Affordable and neat", "Essential nail care", "Perfect for daily wear"],
      price: "₦8,000"
    },
    {
      name: "Standard Package",
      description: "More detailed designs",
      details: ["Balanced style & beauty", "Trendy artistic touches", "Durable finish"],
      price: "₦15,000",
      featured: true
    },
    {
      name: "Premium Package",
      description: "Luxury, bold, and custom looks",
      details: ["For when you want to stand out", "Intricate custom art", "Premium stones & finish"],
      price: "₦25,000+"
    }
  ];

  const addons = ["Stones", "French tips", "Chrome finish", "Extra length"];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="uppercase tracking-[0.3em] text-sm font-medium mb-4 block text-brand-accent">Investment in You</span>
          <h1 className="text-6xl md:text-7xl mb-8">Our Packages</h1>
          <p className="text-xl text-brand-muted leading-relaxed">
            Transparent pricing for exceptional quality. Choose the experience that fits your style.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className={`p-12 rounded-[3.5rem] luxury-shadow flex flex-col items-center text-center ${
                pkg.featured ? 'bg-brand-ink text-white scale-105 relative z-10' : 'bg-white border border-brand-ink/5'
              }`}
            >
              <h3 className="text-3xl mb-4 font-serif">{pkg.name}</h3>
              <p className={`mb-8 ${pkg.featured ? 'text-white/60' : 'text-brand-muted'}`}>
                {pkg.description}
              </p>
              {/* <div className="text-5xl font-serif mb-10 text-brand-accent">{pkg.price}</div> */}
              <ul className="space-y-4 mb-12 flex-1">
                {pkg.details.map((detail, i) => (
                  <li key={i} className="flex items-center gap-3 justify-center">
                    <Check size={14} className="text-brand-accent" />
                    <span className="text-sm font-medium uppercase tracking-wider">{detail}</span>
                  </li>
                ))}
              </ul>
              <a
                href={getWhatsAppUrl(`Hi Only1Lugard, I'd like to book the ${pkg.name}.`)}
                className={`w-full py-5 rounded-full font-bold uppercase tracking-widest transition-all ${
                  pkg.featured ? 'bg-brand-accent text-brand-ink hover:bg-white' : 'bg-brand-ink text-white hover:bg-brand-accent hover:text-brand-ink'
                }`}
              >
                Book Package
              </a>
            </motion.div>
          ))}
        </div>

        <div className="bg-brand-ink text-white p-12 md:p-20 rounded-[4rem]">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl mb-8">Add-ons</h2>
              <p className="text-white/60 mb-10 leading-relaxed">
                Personalize your set with our premium add-ons for that extra touch of luxury.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {addons.map((addon) => (
                  <div key={addon} className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                    <Sparkles size={16} className="text-brand-accent" />
                    <span className="uppercase tracking-widest text-xs font-bold">{addon}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center md:text-left space-y-8">
              <div className="p-8 bg-brand-accent/10 border border-brand-accent/20 rounded-3xl">
                <h3 className="text-2xl mb-4 text-brand-accent italic font-serif">Note:</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Prices may vary based on design complexity and length. Contact us for a precise quote on custom work.
                </p>
              </div>
              <a
                href={getWhatsAppUrl("Hi Only1Lugard, I'd like to ask about prices and availability.")}
                className="inline-flex items-center gap-3 px-10 py-5 bg-white text-brand-ink rounded-full font-bold uppercase tracking-widest hover:bg-brand-accent transition-all"
              >
                <Phone size={18} /> Chat for Price List
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
