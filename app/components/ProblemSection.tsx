"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const problems = [
  {
    icon: "✕",
    text: "小型ルアーは飛距離が足りない",
    sub: "ピンスポットに届かず、チャンスを逃す",
  },
  {
    icon: "✕",
    text: "重くすると泳がない。軽いと届かない",
    sub: "ウェイトと動きの両立ができていない",
  },
  {
    icon: "✕",
    text: "ボトムを攻めたいが根掛かりが怖い",
    sub: "せっかくのポイントを丁寧に攻められない",
  },
  {
    icon: "✕",
    text: "同じルアーを巻き続けても反応が続かない",
    sub: "変化をつけたくても手段がない",
  },
  {
    icon: "✕",
    text: "既製品では調整幅が物足りない",
    sub: "状況を打破できるセッティングに届かない",
  },
];

function ProblemCard({ problem, index }: { problem: typeof problems[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="flex items-start gap-4 p-5 rounded-xl bg-[#1a1a1a]/60 border border-[#f5f0eb]/5"
    >
      <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-[#2a1010] border border-red-900/30 flex items-center justify-center text-red-500 text-xs font-bold">
        {problem.icon}
      </span>
      <div>
        <p className="text-sm sm:text-base font-semibold text-[#f5f0eb] leading-snug mb-1">
          {problem.text}
        </p>
        <p className="text-xs text-[#7a7268] leading-relaxed">{problem.sub}</p>
      </div>
    </motion.div>
  );
}

export default function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-16 sm:py-24 bg-[#111111] relative overflow-hidden">
      {/* 背景アクセント */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-red-900/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <div className="section-divider" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f5f0eb] mb-4">
            使えるルアーが、足りていない
          </h2>
          <p className="text-sm sm:text-base text-[#7a7268] max-w-xl mx-auto leading-relaxed">
            状況は変わる。でも手元のルアーは変わらない。
            <br />
            そのギャップで、何度チャンスを逃してきただろう。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
          {problems.map((p, i) => (
            <ProblemCard key={i} problem={p} index={i} />
          ))}
        </div>

        {/* 締め */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-base sm:text-lg text-[#c9a84c] font-medium">
            チェンジシリーズは、その「変えられない」を解決する。
          </p>
        </motion.div>
      </div>
    </section>
  );
}
