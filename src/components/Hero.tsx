"use client";

import { motion } from "framer-motion";
import {
  Star,
  Utensils,
  Users,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: ShieldCheck,
    label: "Pure Vegetarian",
  },
  {
    icon: Users,
    label: "Family Friendly",
  },
  {
    icon: Utensils,
    label: "Affordable Premium",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Pepper 11 Food"
          fill
          priority
          sizes="100vw"
          className="object-cover scale-105"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/45" />

        {/* GRADIENT */}
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/30 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            {/* BADGE */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-[#c89b5d]/10 backdrop-blur-md border border-[#c89b5d]/30 px-5 py-2 rounded-full mb-8"
            >
              <Star
                className="text-[#d4a762] fill-[#d4a762]"
                size={16}
              />

              <span className="text-[#d4a762] text-sm font-bold uppercase tracking-widest">
                4.7★ Rated Restaurant in Indore
              </span>
            </motion.div>

            {/* HEADING */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.02] mb-6">
              Indore&apos;s <br />
              Favorite <br />
              <span className="text-[#d4a762]">
                Vegetarian
              </span>{" "}
              <br />
              Café Experience
            </h1>

            {/* DESCRIPTION */}
            <p className="text-lg md:text-xl text-white/85 max-w-xl leading-relaxed mb-10">
              Experience the luxurious ambience,
              signature dishes, and warm hospitality
              of Pepper 11 — Indore&apos;s favorite
              vegetarian café destination.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-5">
              <a
                href="tel:+919669727643"
                className="px-10 py-5 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-full hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest text-sm"
              >
                Reserve Table
              </a>
            </div>

            {/* FEATURES */}
            <div className="mt-14 flex flex-wrap gap-8">
              {features.map((item, idx) => {
                const Icon = item.icon;

                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 text-white/80"
                  >
                    <Icon
                      size={20}
                      className="text-[#d4a762]"
                    />

                    <span className="uppercase tracking-widest text-sm">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT SECTION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hidden lg:flex justify-center relative"
          >
            <div className="relative w-[560px] h-[560px] flex items-center justify-center">
              {/* GLOW */}
              <div className="absolute w-full h-full rounded-full bg-[#d4a762]/20 blur-3xl" />

              {/* OUTER RING */}
              <div className="absolute inset-0 rounded-full border-[18px] border-[#d4a762]/20" />

              {/* SECOND RING */}
              <div className="absolute inset-6 rounded-full border border-white/10" />

              {/* MAIN IMAGE */}
              <div className="relative w-[420px] h-[420px] rounded-full overflow-hidden border-[6px] border-[#d4a762]/40 shadow-[0_0_80px_rgba(212,167,98,0.35)] z-10">
                <Image
                  src="/images/pepper11.png"
                  alt="Pepper 11 Restaurant"
                  fill
                  priority
                  sizes="420px"
                  className="object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* FLOATING CARD 1 */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-16 left-0 bg-[#2a2118]/80 backdrop-blur-xl p-4 rounded-3xl border border-white/10 shadow-2xl z-20"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden">
                    <Image
                      src="/images/mega-platter.png"
                      alt="Dish"
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div>
                    <p className="text-white font-bold text-lg">
                      Mega Platter
                    </p>

                    <p className="text-[#d4a762] text-sm">
                      Signature
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* FLOATING CARD 2 */}
              <motion.div
                animate={{ y: [0, 18, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-20 right-0 bg-[#2a2118]/80 backdrop-blur-xl p-4 rounded-3xl border border-white/10 shadow-2xl z-20"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#d4a762] flex items-center justify-center">
                    <Users
                      className="text-black"
                      size={30}
                    />
                  </div>

                  <div>
                    <p className="text-white font-bold text-lg">
                      Luxury Ambience
                    </p>

                    <p className="text-[#d4a762] text-sm">
                      Modern Interior
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">
          Discover
        </span>

        <div className="w-[1px] h-12 bg-linear-to-b from-[#d4a762] to-transparent" />
      </motion.div>
    </section>
  );
}