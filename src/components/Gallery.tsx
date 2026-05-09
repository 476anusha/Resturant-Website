"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  {
    src: "/images/hero-bg.png",
    alt: "Authentic Pav Bhaji",
    size: "lg",
  },
  {
    src: "/images/paneer-handi.png",
    alt: "Paneer Handi",
    size: "sm",
  },
  {
    src: "/images/honey-chilli-potato.png",
    alt: "Honey Chilli Potato",
    size: "sm",
  },
  {
    src: "/images/pepper11.png",
    alt: "Pepper 11 Interior",
    size: "lg",
  },
  {
    src: "/images/paneer-paratha.png",
    alt: "Paneer Paratha",
    size: "sm",
  },
  {
    src: "/images/mega-platter.png",
    alt: "Mega Platter",
    size: "sm",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-24 bg-[#f8f5f0] overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* HEADING */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#d4a762] font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            Visual Journey
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1b1b1b]"
          >
            Our{" "}
            <span className="text-[#d4a762] italic">
              Ambiance
            </span>{" "}
            & Flavors
          </motion.h2>
        </div>

        {/* GALLERY GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[260px]">
          {images.map((image, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className={`relative overflow-hidden rounded-4xl group cursor-pointer shadow-xl ${
                image.size === "lg"
                  ? "lg:col-span-2 lg:row-span-2"
                  : ""
              }`}
            >
              {/* IMAGE */}
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent opacity-80" />

              {/* TEXT */}
              <div className="absolute bottom-0 left-0 p-6 z-10">
                <h3 className="text-white text-xl font-bold mb-2">
                  {image.alt}
                </h3>

                <span className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-xs uppercase tracking-widest">
                  Pepper 11
                </span>
              </div>

              {/* HOVER BORDER */}
              <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 rounded-4xl transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}