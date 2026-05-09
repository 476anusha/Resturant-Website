"use client";

import Image from "next/image";
import { Download, Printer, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function DigitalMenu() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-neutral-100 py-12 px-4 print:p-0 print:bg-white">
      {/* Controls - Hidden during print */}
      <div className="max-w-4xl mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link 
          href="/"
          className="inline-flex items-center space-x-2 text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-bold uppercase tracking-widest text-xs">Back to Website</span>
        </Link>
        
        <div className="flex items-center gap-4">
          <button
            onClick={handlePrint}
            className="inline-flex items-center space-x-3 px-6 py-3 bg-black text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-neutral-800 transition-all shadow-lg"
          >
            <Printer size={18} />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Menu Images Container */}
      <div className="max-w-4xl mx-auto space-y-8 print:space-y-0">
        {[1, 2, 3].map((num) => (
          <div key={num} className="bg-white shadow-2xl rounded-lg overflow-hidden print:shadow-none print:rounded-none break-after-page">
            <div className="relative w-full aspect-[1/1.414]">
              <Image
                src={`/menu/menu-${num}.png`}
                alt={`Pepper 11 Menu Page ${num}`}
                fill
                className="object-contain"
                priority={num === 1}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Footer info - Hidden during print */}
      <div className="max-w-4xl mx-auto mt-12 text-center text-neutral-400 text-[10px] uppercase tracking-[0.2em] print:hidden">
        <p>© 2026 Pepper 11 Cafe & Restaurant. All rights reserved.</p>
        <p className="mt-2">For best quality, use &quot;Save as PDF&quot; in the print dialog.</p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body {
            background: white !important;
          }
          @page {
            margin: 0;
            size: auto;
          }
        }
      ` }} />
    </div>
  );
}
