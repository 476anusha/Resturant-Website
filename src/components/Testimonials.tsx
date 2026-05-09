"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Rahul Sharma",
    rating: 5,
    text: "The best paneer dishes I've had in Indore. The Paneer Handi is a must-try! Ambiance is perfect for family dinners.",
    role: "Food Critic",
  },
  {
    name: "Priya Verma",
    rating: 5,
    text: "Affordable yet premium. The staff is very polite and the service is exceptionally fast. Love the fireplace seating!",
    role: "Regular Customer",
  },
  {
    name: "Ankit Jain",
    rating: 4,
    text: "Excellent interiors and delicious food. The Cheese Naan was perfectly soft and cheesy. Will definitely visit again.",
    role: "Local Guide",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="section-padding bg-secondary overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            Guest Experiences
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-4"
          >
            Loved by <span className="text-accent italic">Indore</span>
          </motion.h2>
          
          <div className="flex items-center justify-center space-x-2 mt-6">
             <div className="flex">
               {[...Array(5)].map((_, i) => (
                 <Star key={i} size={20} className="text-accent fill-accent" />
               ))}
             </div>
             <span className="text-white font-bold text-lg">4.7★ Average Rating</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-[3rem] relative group hover:bg-white/10 transition-all"
            >
              <Quote className="text-accent/20 absolute top-8 right-8" size={40} />
              <div className="flex mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-accent fill-accent" />
                ))}
              </div>
              <p className="text-white/80 text-lg italic mb-8 leading-relaxed">
                &quot;{review.text}&quot;
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-secondary font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{review.name}</h4>
                  <p className="text-accent/60 text-xs uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
