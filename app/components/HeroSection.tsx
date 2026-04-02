"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { change55Url } from "@/app/lib/productUrls";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen min-h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-[#0d0d0d]">
      {/* 背景グラデーション */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1008] via-[#0d0d0d] to-[#0a0a14]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#e8702a] opacity-[0.07] blur-[110px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-[#c9a84c] opacity-[0.05] blur-[90px] rounded-full" />
      </div>

      {/* 背景画像 — モバイルは少し濃く出す */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/*
          hero-bg.jpg 推奨サイズ: 1920×1080 以上の横長写真
          縦長写真の場合は object-position を "center top" に変えると映えやすい
        */}
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-[0.22] sm:opacity-[0.17]"
          priority
          sizes="100vw"
          aria-hidden="true"
        />
        {/* 上下をフェード */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/70 via-transparent to-[#0d0d0d]" />
      </div>

      {/* ─────────── メインコンテンツ ─────────── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 pt-20 pb-10 sm:py-28 flex flex-col items-center text-center">

        {/* シリーズ名バッジ */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="inline-flex items-center gap-2 mb-6 sm:mb-8"
        >
          <span className="w-6 h-px bg-gradient-to-r from-transparent to-[#e8702a]" />
          <span className="text-[10px] sm:text-xs tracking-[0.3em] text-[#e8702a] uppercase font-semibold">
            Change Series
          </span>
          <span className="w-6 h-px bg-gradient-to-l from-transparent to-[#e8702a]" />
        </motion.div>

        {/* メインキャッチコピー — モバイルは3.5xl */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.12 }}
          className="text-[2.4rem] leading-[1.15] sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 sm:mb-6"
        >
          <span className="block text-[#f5f0eb]">小さいのに、飛ぶ。</span>
          <span className="block text-[#f5f0eb]">変えられる。</span>
          <span className="block text-gradient-gold">しかも釣れる。</span>
        </motion.h1>

        {/* サブコピー */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.26 }}
          className="text-[0.82rem] sm:text-base md:text-lg text-[#b0a89a] max-w-xl mx-auto leading-relaxed mb-8 sm:mb-12"
        >
          シンカーや接続位置を変えることで、飛距離・沈み方・アクションまで変化。
          <br className="hidden sm:block" />
          淡水も海水もまたいで魚を連れてくる、チェンジシリーズ。
        </motion.p>

        {/* CTAボタン */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.38 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto items-center"
        >
          <a
            href="#products"
            className="cta-btn inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-[#e8702a] text-white px-8 py-4 rounded-full text-sm font-semibold tracking-wide shadow-lg shadow-orange-900/30"
          >
            <span>商品を選ぶ</span>
            <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#compare"
            className="inline-flex items-center justify-center w-full sm:w-auto border border-[#f5f0eb]/20 text-[#f5f0eb]/70 px-8 py-3.5 sm:py-4 rounded-full text-sm font-medium tracking-wide hover:border-[#e8702a]/60 hover:text-[#f5f0eb] transition-all duration-300"
          >
            モデルを比較する
          </a>
        </motion.div>

        {/* ── 3モデル横並び（スマホでも大きめに） ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.54 }}
          className="flex justify-center gap-5 sm:gap-8 mt-12 sm:mt-16"
        >
          {[
            { src: "/images/change55.jpg", label: "チェンジ55", href: change55Url },
            { src: "/images/change65.jpg", label: "チェンジ65", href: "#products" },
            { src: "/images/change55-sakushiki.jpg", label: "55削式", href: "#products" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-2 group"
            >
              {/* モバイル: 22vw相当、PC: 80px固定 — 白背景物撮り用 */}
              <div className="relative w-[22vw] h-[22vw] max-w-[88px] max-h-[88px] sm:w-20 sm:h-20 rounded-full overflow-hidden border border-[#f5f0eb]/12 bg-[#f0ebe3] group-hover:border-[#e8702a]/40 transition-colors duration-300 shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
                <div className="absolute inset-[10%]">
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                    sizes="88px"
                  />
                </div>
              </div>
              <span className="text-[10px] sm:text-[11px] text-[#b0a89a] tracking-wide group-hover:text-[#e8702a] transition-colors duration-200">
                {item.label}
              </span>
            </a>
          ))}
        </motion.div>
      </div>

      {/* スクロール誘導 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-[9px] tracking-[0.25em] text-[#b0a89a]/40 uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <svg className="w-5 h-5 text-[#e8702a]/45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
