"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";

export default function Reservation() {
  return (
    <section id="contact" className="relative">
      {/* CTA Strip */}
      <div className="bg-accent py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-secondary mb-4">
                Craving Something Delicious?
              </h2>
              <p className="text-secondary/70 text-lg">
                Book your table for a delightful experience at Indore&apos;s favorite cafe.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="tel:+919669727643"
                className="px-10 py-5 bg-secondary text-white font-bold rounded-full hover:bg-white hover:text-secondary transition-all shadow-xl uppercase tracking-widest text-sm"
              >
                Reserve a Table Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Contact & Map Section */}
      <div id="reservation" className="section-padding bg-light-bg">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <span className="text-accent font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
                  Find Us
                </span>
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-8">
                  Visit Pepper 11
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-accent">
                    <MapPin size={20} />
                    <span className="font-bold uppercase tracking-widest text-xs">Address</span>
                  </div>
                  <p className="text-text-main/70 leading-relaxed">
                    Sai Dwarka Avenue, 577, Annapurna Rd, Vigyan Nagar, Indore, Madhya Pradesh 452009
                  </p>
                  <button className="flex items-center space-x-2 text-accent text-sm font-bold uppercase tracking-widest hover:underline">
                    <span>Get Directions</span>
                    <ExternalLink size={14} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-accent">
                    <Phone size={20} />
                    <span className="font-bold uppercase tracking-widest text-xs">Call Us</span>
                  </div>
                  <p className="text-secondary text-xl font-bold">
                    +91 96697 27643
                  </p>
                  <p className="text-text-main/60 text-sm italic">
                    For reservations & takeaway
                  </p>
                </div>

                <div className="space-y-4 col-span-full">
                  <div className="flex items-center space-x-3 text-accent">
                    <Clock size={20} />
                    <span className="font-bold uppercase tracking-widest text-xs">Opening Hours</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <p className="text-text-main/70">Mon – Sun:</p>
                    <p className="text-secondary font-bold text-right">11:00 AM – 11:30 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map Placeholder/Frame */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative min-h-[400px] rounded-[3rem] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 group"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3681.258936306509!2d75.8340836!3d22.6814324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd02e6e3c04d%3A0x9d5e3c3b0f5e3e3e!2sPepper%2011%20Cafe%20%26%20Restaurant!5e0!3m2!1sen!2sin!4v1715183742410!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[12px] border-white/20 rounded-[3rem] group-hover:border-transparent transition-all" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
