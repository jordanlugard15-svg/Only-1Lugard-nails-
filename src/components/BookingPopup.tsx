import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift } from 'lucide-react';

export default function BookingPopup() {
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeen = localStorage.getItem('hasSeenPopup');
      if (!hasSeen) {
        setIsOpen(true);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('hasSeenPopup', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-ink/40 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-brand-cream p-8 rounded-2xl luxury-shadow border border-brand-accent/20"
            id="discount-popup"
          >
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-brand-muted hover:text-brand-ink transition-colors"
              id="close-popup-btn"
            >
              <X size={20} />
            </button>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-accent/10 rounded-full mb-4">
                <Gift className="text-brand-accent" size={24} />
              </div>
              <h2 className="text-3xl font-serif mb-2" id="popup-title">Welcome Gift</h2>
              <p className="text-brand-muted mb-6">
                Get <span className="text-brand-ink font-bold">10% Off</span> Your First Visit
              </p>
              <button
                onClick={closePopup}
                className="w-full py-4 bg-brand-ink text-white rounded-full font-medium hover:bg-brand-ink/90 transition-all active:scale-[0.98]"
                id="claim-offer-btn"
              >
                Claim Offer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
