"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { change55Url, change65Url, change55SakushikiUrl } from "@/app/lib/productUrls";

const ctaProducts = [
  {
    id: "55",
    name: "チェンジ55",
    price: "¥3,300",
    image: "/images/change55.jpg",
    tag: "まず本命なら",
    tagColor: "bg-[#e8702a] text-white",
    desc: "実績最強の主力モデル。これが答え。",
    btnLabel: "チェンジ55を購入する",
    btnStyle: "bg-[#e8702a] text-white shadow-xl shadow-orange-900/40 hover:bg-[#d4621e]",
    highlight: true,
    url: change55Url,
  },
  {
    id: "65",
    name: "チェンジ65",
    price: "¥3,300",
    image: "/images/change65.jpg",
    tag: "広く攻めるなら",
    tagColor: "bg-[#c9a84c] text-[#0d0d0d]",
    desc: "大きく、広く、遠くに攻めたい方へ。",
    btnLabel: "チェンジ65を購入する",
    btnStyle: "bg-[#c9a84c] text-[#0d0d0d] hover:bg-[#b89740]",
    highlight: false,
    url: change65Url,
  },
  {
    id: "55sakushiki",
    name: "チェンジ55削式",
    price: "¥2,300",
    image: "/images/change55-sakushiki.jpg",
    tag: "まず試すなら",
    tagColor: "bg-[#3a3a3a] text-[#b0a89a] border border-[#f5f0eb]/15",
    desc: "最初の1本。チェンジを体感する入口。",
    btnLabel: "チェンジ55削式を購入する",
    btnStyle: "bg-[#2a2a2a] text-[#f5f0eb] border border-[#f5f0eb]/20 hover:border-[#f5f0eb]/40",
    highlight: false,
    url: change55SakushikiUrl,
  },
];

export default function FinalCTASection() {
  return (
    <section id="final-cta" className="py-20 sm:py-28 bg-[#0d0d0d] relative overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#e8702a]/30 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#e8702a] opacity-[0.04] blur-[110px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* ヘッドライン */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-[10px] sm:text-xs tracking-[0.3em] text-[#e8702a] uppercase mb-3 sm:mb-4">Now on Sale</p>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#f5f0eb] leading-snug mb-4 sm:mb-6">
            あなたの釣りに、<br />
            <span className="text-gradient-gold">変化を加える。</span>
          </h2>
          <p className="text-xs sm:text-base text-[#7a7268] max-w-lg mx-auto leading-relaxed">
            3モデルから、あなたの釣りに合ったものを選んでください。<br />
            迷ったら本命の55から。試したいなら削式から。
          </p>
        </motion.div>

        {/* 3商品CTA — スマホは縦積み、PCは3カラム */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-10 sm:mb-14">
          {ctaProducts.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className={`relative flex flex-col rounded-2xl overflow-hidden border ${
                p.highlight
                  ? "border-[#e8702a]/40 bg-gradient-to-b from-[#1e1208] to-[#1a1a1a]"
                  : "border-[#f5f0eb]/8 bg-[#1a1a1a]/60"
              }`}
            >
              {/* スマホは横並び、PCは縦積み */}
              <div className="flex sm:flex-col">
                {/* 画像 — 白背景物撮り用 */}
                <div className="relative w-28 sm:w-full flex-shrink-0 aspect-square sm:aspect-[4/3] bg-[#f0ebe3] overflow-hidden">
                  <div className="absolute inset-0 p-2 sm:p-3">
                    <div className="relative w-full h-full">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.10)]"
                        sizes="(max-width: 640px) 112px, 33vw"
                      />
                    </div>
                  </div>
                  {/* タグ */}
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
                    <span className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full ${p.tagColor}`}>
                      {p.tag}
                    </span>
                  </div>
                </div>

                {/* コンテンツ */}
                <div className="flex flex-col flex-1 p-4 sm:p-5">
                  <h3 className="text-sm sm:text-base font-bold text-[#f5f0eb] mb-1">{p.name}</h3>
                  <p className="text-[11px] sm:text-xs text-[#7a7268] mb-2 sm:mb-3 flex-1 leading-relaxed">{p.desc}</p>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <span className="text-base sm:text-lg font-bold text-gradient-gold">{p.price}</span>
                    <span className="text-[10px] text-[#5a5248]">税込</span>
                  </div>
                  <a
                    href={p.url}
                    className={`cta-btn block w-full text-center py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${p.btnStyle}`}
                  >
                    {p.btnLabel}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 締めメッセージ */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center"
        >
          <p className="text-xs text-[#5a5248] leading-relaxed">
            ご注文・お問い合わせはショップページよりどうぞ。<br />
            ハンドメイドモデルは生産数に限りがございます。
          </p>
        </motion.div>
      </div>
    </section>
  );
}
