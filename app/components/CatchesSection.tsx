"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const catchImages = Array.from({ length: 16 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { src: `/images/catches/${n}.jpg`, alt: `釣果写真${n}` };
});

export default function CatchesSection() {
  return (
    <section id="catches" className="py-16 sm:py-24 bg-[#111111] relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#c9a84c] opacity-[0.04] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ y: 24 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <div className="section-divider" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f5f0eb] mb-4">
            釣果が、証明している
          </h2>
          <p className="text-sm sm:text-base text-[#7a7268] max-w-lg mx-auto leading-relaxed">
            淡水・海水・魚種を問わず、実釣で積み上げてきた実績。
            <br />
            言葉より、写真が語る。
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {catchImages.map((item, i) => (
            <motion.div
              key={item.src}
              initial={{ scale: 0.95 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.07, ease: "easeOut" }}
              className="relative aspect-square rounded-xl overflow-hidden bg-[#1a1a1a]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
