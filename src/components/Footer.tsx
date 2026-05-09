"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Globe, Mail, X, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-secondary text-white pt-24 pb-12 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col">
              <span className="text-3xl font-heading font-bold text-accent tracking-tighter">
                PEPPER 11
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/60 -mt-1">
                Cafe & Restaurant
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              One of Indore&apos;s most loved vegetarian cafes offering flavorful comfort food and premium ambiance at affordable prices.
            </p>
            <div className="flex space-x-4">
              {[Globe, Mail, X].map((Icon, idx) => (
                <Link
                  key={idx}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-secondary transition-all"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs">Explore</h4>
            <ul className="space-y-4">
              {["Home", "About", "Menu", "Gallery", "Reviews", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-white/60 hover:text-white transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cuisine Specials */}
          <div className="space-y-6">
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs">Our Cuisine</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li>North Indian Specials</li>
              <li>Paneer Delicacies</li>
              <li>Tandoori Starters</li>
              <li>Chinese Fusion</li>
              <li>Deserts & Shakes</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs">Join Our List</h4>
            <p className="text-white/50 text-sm">Receive exclusive offers and updates.</p>
            <div className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
              />
              <button className="w-full py-3 bg-accent text-secondary font-bold rounded-xl text-xs uppercase tracking-widest hover:bg-white transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:row-reverse md:flex-row items-center justify-between gap-6">
          <p className="text-white/30 text-[10px] uppercase tracking-widest">
            © 2024 Pepper 11 Cafe & Restaurant. All Rights Reserved.
          </p>
          
          <button
            onClick={scrollToTop}
            className="group flex items-center space-x-3 text-white/40 hover:text-accent transition-colors"
          >
            <span className="text-[10px] uppercase tracking-widest">Back to top</span>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
