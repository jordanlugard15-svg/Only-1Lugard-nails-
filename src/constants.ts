/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const WHATSAPP_NUMBER = "2349000000000"; // Placeholder, real one would go here
export const BUSINESS_HOURS = "Mon – Sat: 9AM – 7PM";

export const getWhatsAppUrl = (message?: string) => {
  const defaultMsg = "Hi Only1Lugard, I’d like to book an appointment.\nPlease share available dates and prices";
  const encodedMsg = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;
};

export const SERVICES = [
  {
    id: "acrylic",
    title: "Acrylic Nails",
    description: "Strong, stylish, and built to last. Perfect for bold looks.",
    features: ["Strong finish", "Custom shapes & lengths", "Trendy designs"],
    price: "From ₦15,000",
    image: "https://picsum.photos/seed/nails1/800/600"
  },
  {
    id: "gel",
    title: "Gel Polish",
    description: "Shiny, natural, and long-lasting finish.",
    features: ["Smooth finish", "No chipping", "Lightweight feel"],
    price: "From ₦8,000",
    image: "https://picsum.photos/seed/nails2/800/600"
  },
  {
    id: "pedicure",
    title: "Pedicure",
    description: "Clean, soft, and refreshed feet with a luxury touch.",
    features: ["Deep cleaning", "Soft skin treatment", "Polish finish"],
    price: "From ₦10,000",
    image: "https://picsum.photos/seed/nails3/800/600"
  },
  {
    id: "custom",
    title: "Custom Nail Art",
    description: "Unique designs made just for you. Stand out every time.",
    features: ["Unique designs", "Stones, chrome, patterns", "Fully personalized"],
    price: "Custom Quote",
    image: "https://picsum.photos/seed/nails4/800/600"
  }
];

export const TESTIMONIALS = [
  { name: "Ada", text: "I’ve never had nails this clean and beautiful before!" },
  { name: "Chioma", text: "Lasted over 3 weeks and still looked fresh." },
  { name: "Sarah", text: "Everyone keeps asking me where I did my nails!" }
];
