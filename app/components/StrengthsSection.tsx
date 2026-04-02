"use client";

import { motion } from "framer-motion";

const strengths = [
  {
    number: "01",
    title: "小さいのに飛距離が出る",
    body: "コンパクトなシルエットに最適化された重心設計。風の中でも狙ったポイントに届ける飛距離を確保。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "状況に合わせて変えられる",
    body: "シンカーウェイトと接続位置の組み合わせで、同じルアーが全く異なるキャラクターに変貌する。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "ボトム攻略に強い",
    body: "自立する設計でズル引き・リフト&フォールが安定。ボトムを制することで食わせのチャンスが増える。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "巻くだけで終わらない",
    body: "タダ巻き・ストップ&ゴー・シェイク・スラッキング。多彩なアクションで魚の反応を引き出し続ける。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "淡水・海水をまたいで使える",
    body: "バス・ナマズから、シーバス・チヌ・マダイまで。1本で幅広い魚種に対応する汎用性の高さ。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function StrengthsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#e8702a]/10 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="section-divider" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f5f0eb] mb-4">
            チェンジシリーズの強み
          </h2>
          <p className="text-sm sm:text-base text-[#7a7268] max-w-md mx-auto leading-relaxed">
            1本のルアーに込めた、5つの答え。
          </p>
        </motion.div>

        <div className="space-y-4">
          {strengths.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="group flex items-start gap-5 p-5 sm:p-6 rounded-2xl bg-[#1a1a1a]/60 border border-[#f5f0eb]/5 hover:border-[#e8702a]/25 transition-colors duration-300"
            >
              {/* ナンバー */}
              <div className="flex-shrink-0">
                <span className="text-3xl sm:text-4xl font-bold text-gradient-gold opacity-40 font-mono leading-none">
                  {s.number}
                </span>
              </div>

              {/* コンテンツ */}
              <div className="flex-1 pt-0.5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="text-[#e8702a]">{s.icon}</div>
                  <h3 className="text-base sm:text-lg font-bold text-[#f5f0eb]">{s.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-[#7a7268] leading-relaxed">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
