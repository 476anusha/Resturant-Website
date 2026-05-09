"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-[#f8f5f0] overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT SIDE IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.15)] z-10 border border-white/20">
              <Image
                src="/images/pepper11.png"
                alt="Pepper 11 Restaurant Interior"
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Soft Glow */}
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-[#d4a762]/20 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* RIGHT SIDE CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Subtitle */}
            <span className="text-[#d4a762] font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
              Our Story
            </span>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111827] mb-8 leading-tight">
              A Passion for Pure <br />
              Vegetarian Gastronomy
            </h2>

            {/* Description */}
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                At Pepper 11, we believe that great food is about more than
                just taste — it&apos;s about the memories created around the
                table. Located in the heart of Indore, our café was born from a
                simple vision: to offer premium vegetarian dining that remains
                warm, welcoming, and affordable.
              </p>

              <p>
                From our signature Paneer specialties to authentic North Indian
                flavors, every dish is prepared using fresh ingredients,
                traditional spices, and modern presentation. Our luxurious
                ambience creates the perfect destination for family gatherings,
                celebrations, and unforgettable evenings.
              </p>
            </div>

            {/* Quote Card */}
            <div className="mt-12 p-8 bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] relative border border-black/5">
              <Quote
                className="absolute top-5 right-5 text-[#d4a762]/20"
                size={48}
              />

              <p className="text-2xl md:text-3xl italic text-[#111827] mb-4 leading-relaxed">
                &quot;Great food is best enjoyed together.&quot;
              </p>

              <p className="text-[#d4a762] font-bold uppercase tracking-widest text-xs">
                — The Pepper 11 Philosophy
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-black/5 hover:-translate-y-1 transition-transform duration-300">
                <h4 className="text-4xl font-bold text-[#111827] mb-2">
                  4.7★
                </h4>

                <p className="text-sm uppercase tracking-widest text-[#d4a762]">
                  Customer Rating
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg border border-black/5 hover:-translate-y-1 transition-transform duration-300">
                <h4 className="text-4xl font-bold text-[#111827] mb-2">
                  100%
                </h4>

                <p className="text-sm uppercase tracking-widest text-[#d4a762]">
                  Pure Vegetarian
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}