import { motion } from 'motion/react';
import { Sparkles, Heart, Shield, User } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <span className="uppercase tracking-[0.3em] text-sm font-medium mb-4 block text-brand-accent">Our Passion</span>
            <h1 className="text-6xl md:text-7xl mb-8 leading-tight">Beyond <br /> <span className="italic">Beauty</span></h1>
            <p className="text-xl text-brand-muted leading-relaxed">
              At Only1Lugard, nails are more than beauty — they’re a statement.
            </p>
            <p className="text-lg text-brand-muted leading-relaxed">
              With a passion for perfection and attention to detail, every client gets a look that fits their personality. Clean tools, quality products, and creative designs are the standard.
            </p>
            <div className="p-8 bg-white rounded-3xl luxury-shadow border border-brand-ink/5 italic font-serif text-2xl text-brand-ink">
              “You don’t just get your nails done — you get confidence.”
            </div>
          </motion.div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-[4rem]">
              <img
                src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=2570&auto=format&fit=crop"
                alt="Artist working"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-ink text-brand-accent rounded-full flex flex-col items-center justify-center p-6 text-center luxury-shadow">
              <Sparkles size={32} className="mb-2" />
              <span className="font-bold text-xs uppercase tracking-widest">Master Technician</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              icon: <Shield />,
              title: "Hygienic",
              text: "Medical-grade sterilization for every tool, every time. Your safety is my priority."
            },
            {
              icon: <Heart />,
              title: "Tailored",
              text: "No cookie-cutter designs. We consult to find the shape and art that reflects YOU."
            },
            {
              icon: <User />,
              title: "Professional",
              text: "A friendly, private environment where you can relax while we work our magic."
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-12 bg-white rounded-[3rem] luxury-shadow border border-brand-ink/5 text-center"
            >
              <div className="w-16 h-16 bg-brand-accent/10 text-brand-accent rounded-2xl flex items-center justify-center mx-auto mb-8">
                {item.icon}
              </div>
              <h3 className="text-2xl mb-4 font-serif">{item.title}</h3>
              <p className="text-brand-muted leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
