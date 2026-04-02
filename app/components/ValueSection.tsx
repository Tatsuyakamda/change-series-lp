"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const values = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l4-4m0 0l4 4M7 3v18M21 17l-4 4m0 0l-4-4m4 4V3" />
      </svg>
    ),
    title: "シンカー変更で全部変わる",
    body: "シンカー重量を変えることで飛距離・沈下速度・巻き感まで一変。ノーシンカーから+8gまで、状況に合わせて選べる。",
    accent: "飛距離 / 沈下速度 / 巻き感",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
      </svg>
    ),
    title: "接続位置でアクションが変わる",
    body: "接続位置をノーズかテールに切り替えるだけで、動きのキャラクターが変化。その日の反応を見ながらリアルタイムに対応。",
    accent: "ノーズ接続 / テール接続",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <circle cx="12" cy="20" r="1" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12M4 12l8-8 8 8" />
      </svg>
    ),
    title: "立ちやすい設計でボトム攻略",
    body: "ボトムで自然に立つ設計により、ズル引きやリフト&フォールが安定。根掛かりリスクを抑えながらボトムを丁寧に攻められる。",
    accent: "ボトム攻略 / 根掛かり軽減",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    title: "小さいのによく飛び、魚種も広い",
    body: "コンパクトなシルエットながら飛距離は圧倒的。バス・シーバス・チヌ・マダイ・ナマズ・イカまで、淡水・海水を問わない実績。",
    accent: "淡水 / 海水 / 幅広い魚種",
  },
];

export default function ValueSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#0d0d0d] relative overflow-hidden">
      {/* 背景アクセント */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-[#e8702a] opacity-[0.04] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="section-divider" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f5f0eb] mb-4">
            チェンジシリーズが<br className="sm:hidden" />できること
          </h2>
          <p className="text-sm sm:text-base text-[#7a7268] max-w-lg mx-auto leading-relaxed">
            1本のルアーが、状況に応じて変化する。<br />
            これが「チェンジ」という名前の理由。
          </p>
        </motion.div>

        {/* シンカー画像 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative w-full max-w-2xl mx-auto mb-14 rounded-2xl overflow-hidden"
        >
          {/* 白背景物撮り用: オフホワイト背景 + contain */}
          <div className="aspect-[16/7] relative bg-[#f0ebe3]">
            <div className="absolute inset-0 p-3 sm:p-5">
              <div className="relative w-full h-full">
                <Image
                  src="/images/change55-sinkers.jpg"
                  alt="シンカー変更の様子"
                  fill
                  className="object-contain drop-shadow-[0_4px_20px_rgba(0,0,0,0.12)]"
                  sizes="(max-width: 768px) 100vw, 672px"
                />
              </div>
            </div>
            {/* テキストはピル型で画像に重ねない */}
            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 flex flex-col gap-1">
              <span className="inline-block text-[9px] sm:text-[10px] tracking-widest text-[#c9a84c] uppercase bg-[#111]/75 backdrop-blur-sm px-2.5 py-1 rounded-full w-fit">
                Sinker System
              </span>
              <span className="inline-block text-[11px] sm:text-xs text-[#f5f0eb]/90 bg-[#111]/60 backdrop-blur-sm px-2.5 py-1 rounded-full w-fit">
                シンカーを変えれば、ルアーが変わる
              </span>
            </div>
          </div>
        </motion.div>

        {/* バリューカード */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="group relative p-6 rounded-2xl bg-[#1a1a1a]/70 border border-[#f5f0eb]/6 hover:border-[#e8702a]/30 transition-colors duration-300"
            >
              {/* アイコン */}
              <div className="w-12 h-12 rounded-xl bg-[#e8702a]/10 border border-[#e8702a]/20 flex items-center justify-center text-[#e8702a] mb-4 group-hover:bg-[#e8702a]/15 transition-colors duration-300">
                {v.icon}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#f5f0eb] mb-2 leading-snug">
                {v.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#7a7268] leading-relaxed mb-4">
                {v.body}
              </p>

              {/* タグ */}
              <div className="flex flex-wrap gap-1.5">
                {v.accent.split(" / ").map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-[#c9a84c]/10 text-[#c9a84c] border border-[#c9a84c]/20 tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
