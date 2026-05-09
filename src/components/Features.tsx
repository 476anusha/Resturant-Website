"use client";

import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Heart, Wallet, Users, Zap, Utensils, MapPin } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "Sourced daily from local farmers to ensure peak flavor and nutrition.",
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Kitchen",
    description: "Strict safety protocols and pristine cooking environment.",
  },
  {
    icon: Utensils,
    title: "Authentic Taste",
    description: "Traditional recipes preserved and perfected over generations.",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description: "Premium dining experience that doesn&apos;t break the bank.",
  },
  {
    icon: Heart,
    title: "Cozy Ambiance",
    description: "Warm lighting and fireplace vibes for ultimate comfort.",
  },
  {
    icon: Users,
    title: "Family Friendly",
    description: "Spacious seating and a menu that delights all age groups.",
  },
  {
    icon: Zap,
    title: "Fast Service",
    description: "Efficient staff ensuring your meal arrives hot and fresh.",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Easily accessible in the heart of Vigyan Nagar, Indore.",
  },
];

export default function Features() {
  return (
    <section className="section-padding bg-primary-bg/10">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-4"
          >
            The Pepper 11 <span className="text-accent italic">Difference</span>
          </motion.h2>
          <p className="text-text-main/60 max-w-2xl mx-auto">
            Experience the perfect blend of tradition, quality, and hospitality that makes us Indore&apos;s most loved vegetarian destination.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-[2rem] shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-accent/10 transition-all border border-transparent hover:border-accent/20"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-heading font-bold text-secondary mb-3">
                {feature.title}
              </h3>
              <p className="text-text-main/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
