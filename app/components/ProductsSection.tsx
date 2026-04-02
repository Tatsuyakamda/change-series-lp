"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { change55Url, change65Url, change55SakushikiUrl } from "@/app/lib/productUrls";

const products = [
  {
    id: "55",
    name: "チェンジ55",
    price: "¥3,300",
    tag: "主力・実績No.1",
    tagColor: "bg-[#e8702a]/15 text-[#e8702a] border-[#e8702a]/25",
    image: "/images/change55.jpg",
    description:
      "シリーズ最多の釣果実績を誇る主力モデル。コンパクトながら圧倒的な飛距離と、淡水・海水を問わない広い魚種対応力が最大の武器。まずチェンジシリーズを始めるなら、このモデルから。",
    points: [
      "実釣で積み上げた最多実績",
      "魚種の幅がシリーズ最広",
      "シンカー・接続位置変更でフル可変",
      "ボトム攻略からサーフェスまで対応",
    ],
    cta: "チェンジ55を注文する",
    ctaStyle: "bg-[#e8702a] text-white shadow-lg shadow-orange-900/30",
    highlight: true,
    url: change55Url,
  },
  {
    id: "65",
    name: "チェンジ65",
    price: "¥3,300",
    tag: "拡張・広範囲モデル",
    tagColor: "bg-[#c9a84c]/10 text-[#c9a84c] border-[#c9a84c]/25",
    image: "/images/change65.jpg",
    description:
      "55をサイズアップした拡張モデル。大きくなったシルエットで視認性とアピール力が増し、オープンウォーターや大型魚を意識した釣りに真価を発揮。55を使い込んだ次の1本として最適。",
    points: [
      "サイズアップで視認性・アピール力UP",
      "広いレンジと状況に対応",
      "より大型魚を意識したセッティングも可能",
      "55との使い分けで戦略が広がる",
    ],
    cta: "チェンジ65を注文する",
    ctaStyle: "bg-[#c9a84c] text-[#0d0d0d] shadow-lg shadow-yellow-900/20",
    highlight: false,
    url: change65Url,
  },
  {
    id: "55sakushiki",
    name: "チェンジ55削式",
    price: "¥2,300",
    tag: "CNC削り出し・入門",
    tagColor: "bg-[#3a3a3a] text-[#b0a89a] border-[#f5f0eb]/15",
    image: "/images/change55-sakushiki.jpg",
    description:
      "CNC削り出し製法によって精密に成形されたエントリーモデル。価格を抑えながらもチェンジの本質的な機能を体感できる。手作業仕上げが持つ「クラフト感」も随所に残され、ギアとしての満足感も高い。",
    points: [
      "CNC削り出し精度の高い仕上げ",
      "税込2,300円のコストパフォーマンス",
      "チェンジシリーズを最初に試す入口",
      "手作業フィニッシュの風合いも残す",
    ],
    cta: "チェンジ55削式を注文する",
    ctaStyle: "bg-[#2a2a2a] text-[#f5f0eb] border border-[#f5f0eb]/15 hover:border-[#f5f0eb]/30",
    highlight: false,
    url: change55SakushikiUrl,
  },
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-16 sm:py-24 bg-[#111111] relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#e8702a] opacity-[0.04] blur-[100px] rounded-full pointer-events-none" />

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
            ラインナップ
          </h2>
          <p className="text-sm sm:text-base text-[#7a7268] max-w-md mx-auto leading-relaxed">
            3モデルそれぞれに、明確な役割がある。
          </p>
        </motion.div>

        <div className="space-y-8 sm:space-y-10">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.05, ease: "easeOut" }}
              className={`grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 p-6 sm:p-8 rounded-2xl border ${
                p.highlight
                  ? "border-[#e8702a]/30 bg-gradient-to-br from-[#1e1208] to-[#1a1a1a]"
                  : "border-[#f5f0eb]/7 bg-[#1a1a1a]/50"
              }`}
            >
              {/* 画像 — 白背景物撮り用: オフホワイト背景 + contain + パディング */}
              <div className={`relative rounded-xl overflow-hidden aspect-square sm:aspect-[4/3] bg-[#f0ebe3] ${i % 2 !== 0 ? "sm:order-2" : ""} product-img-wrap`}>
                {/* absolute inset-0 + padding → inner relative → Image fill（Next.js fill の要件を満たす） */}
                <div className="absolute inset-0 p-3 sm:p-4">
                  <div className="relative w-full h-full">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>

              {/* テキスト */}
              <div className={`flex flex-col justify-center ${i % 2 !== 0 ? "sm:order-1" : ""}`}>
                {/* タグ */}
                <span className={`inline-block self-start text-[10px] font-bold px-2.5 py-0.5 rounded-full border mb-3 tracking-wide ${p.tagColor}`}>
                  {p.tag}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-[#f5f0eb] mb-1">{p.name}</h3>
                <div className="flex items-baseline gap-1.5 mb-4">
                  <span className="text-xl font-bold text-gradient-gold">{p.price}</span>
                  <span className="text-xs text-[#5a5248]">税込</span>
                </div>

                <p className="text-xs sm:text-sm text-[#8a8278] leading-relaxed mb-5">
                  {p.description}
                </p>

                <ul className="space-y-1.5 mb-6">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs text-[#9a9289]">
                      <span className="flex-shrink-0 mt-0.5 text-[#e8702a]">—</span>
                      {pt}
                    </li>
                  ))}
                </ul>

                <a
                  href={p.url}
                  className={`cta-btn inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-semibold transition-all duration-200 ${p.ctaStyle}`}
                >
                  {p.cta}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
