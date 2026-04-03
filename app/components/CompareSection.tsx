"use client";

import { motion } from "framer-motion";
import { change55Url, change65Url, change55SakushikiUrl } from "@/app/lib/productUrls";

const models = [
  {
    id: "55",
    name: "チェンジ55",
    subtitle: "主力モデル",
    price: "¥3,300",
    size: "55mm",
    badge: "本命",
    badgeColor: "bg-[#e8702a] text-white",
    highlight: true,
    features: [
      "実績No.1の主力モデル",
      "魚種の幅が最も広い",
      "小さいのに飛距離が出る",
      "バランスが最も取れたセッティング",
    ],
    forWho: "まず最初に手にするべきモデル",
    recommend: "淡水・海水どちらも / 魚種を問わず狙いたい方 / まず本命の1本を選ぶなら",
    cta: "チェンジ55を購入",
    ctaStyle: "bg-[#e8702a] text-white shadow-lg shadow-orange-900/30",
    url: change55Url,
  },
  {
    id: "65",
    name: "チェンジ65",
    subtitle: "拡張モデル",
    price: "¥3,300",
    size: "65mm",
    badge: "広範囲",
    badgeColor: "bg-[#c9a84c] text-[#0d0d0d]",
    highlight: false,
    features: [
      "サイズアップで広い状況に対応",
      "シルエットが大きく目立ちやすい",
      "飛距離・アピール力がさらにアップ",
      "55を使い込んだ後の拡張として最適",
    ],
    forWho: "広く・遠く・大きく攻めたい方",
    recommend: "オープンウォーター / 大型魚を意識する場合 / 55の次のステップとして",
    cta: "チェンジ65を購入",
    ctaStyle: "bg-[#c9a84c] text-[#0d0d0d] shadow-lg shadow-yellow-900/20",
    url: change65Url,
  },
  {
    id: "55sakushiki",
    name: "チェンジ55削式",
    subtitle: "入門モデル",
    price: "¥2,300",
    size: "55mm",
    badge: "お試し",
    badgeColor: "bg-[#3a3a3a] text-[#f5f0eb] border border-[#f5f0eb]/20",
    highlight: false,
    features: [
      "CNC削り出しによる精密な仕上げ",
      "価格を抑えたエントリーモデル",
      "手作業仕上げの風合いも残る",
      "チェンジを体験するための入口",
    ],
    forWho: "まず試してみたい方",
    recommend: "初めてチェンジを使う方 / コスパ重視の方 / ギア感を楽しみたい方",
    cta: "チェンジ55削式を購入",
    ctaStyle: "bg-[#2a2a2a] text-[#f5f0eb] border border-[#f5f0eb]/15 hover:border-[#f5f0eb]/30",
    url: change55SakushikiUrl,
  },
];

const compareRows = [
  { label: "価格", keys: ["¥3,300", "¥3,300", "¥2,300"] },
  { label: "サイズ", keys: ["55mm", "65mm", "55mm"] },
  { label: "仕上げ", keys: ["ハンドメイド", "ハンドメイド", "CNC削り出し"] },
  { label: "飛距離", keys: ["◎", "◎◎", "◎"] },
  { label: "魚種の幅", keys: ["◎◎", "◎", "◎"] },
  { label: "おすすめ度", keys: ["★★★", "★★☆", "★★☆"] },
];

export default function CompareSection() {
  return (
    <section id="compare" className="py-16 sm:py-24 bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-[#e8702a] opacity-[0.03] blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ y: 24 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <div className="section-divider" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f5f0eb] mb-4">
            3モデルを比較する
          </h2>
          <p className="text-sm sm:text-base text-[#7a7268] max-w-lg mx-auto leading-relaxed">
            それぞれに役割がある。選ぶ基準は「何を釣りたいか」ではなく、「どう攻めたいか」。
          </p>
        </motion.div>

        {/* スマホ用ヒント */}
        <p className="text-center text-[10px] text-[#5a5248] mb-3 sm:hidden">← スワイプして比較 →</p>

        {/* モデルカード（スマホはスナップ付きスクロール） */}
        <div className="overflow-x-auto -mx-5 px-5 pb-1 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: "none" }}>
          <div className="flex gap-4 min-w-max sm:min-w-0 sm:grid sm:grid-cols-3">
            {models.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ y: 24 }}
                whileInView={{ y: 0 }}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
                className={`relative w-[78vw] max-w-[300px] sm:w-auto sm:max-w-none flex-shrink-0 sm:flex-shrink snap-start rounded-2xl border p-5 sm:p-6 ${
                  m.highlight
                    ? "border-[#e8702a]/40 bg-gradient-to-b from-[#1e1208] to-[#1a1a1a]"
                    : "border-[#f5f0eb]/8 bg-[#1a1a1a]/60"
                }`}
              >
                {/* バッジ */}
                <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-3 tracking-wider ${m.badgeColor}`}>
                  {m.badge}
                </span>

                <h3 className="text-lg sm:text-xl font-bold text-[#f5f0eb] mb-0.5">{m.name}</h3>
                <p className="text-xs text-[#7a7268] mb-3">{m.subtitle}</p>

                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-2xl font-bold text-gradient-gold">{m.price}</span>
                  <span className="text-xs text-[#5a5248]">（税込）</span>
                </div>

                {/* 特徴リスト */}
                <ul className="space-y-2 mb-5">
                  {m.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-[#9a9289]">
                      <span className="flex-shrink-0 mt-0.5 w-3.5 h-3.5 rounded-full bg-[#e8702a]/20 flex items-center justify-center">
                        <svg className="w-2 h-2 text-[#e8702a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* こんな人に */}
                <div className="mb-5 p-3 rounded-xl bg-[#111]/50 border border-[#f5f0eb]/5">
                  <p className="text-[10px] text-[#5a5248] mb-1 uppercase tracking-widest">こんな方に</p>
                  <p className="text-xs text-[#b0a89a] leading-relaxed">{m.recommend}</p>
                </div>

                {/* CTAボタン */}
                <a
                  href={m.url}
                  className={`cta-btn block w-full text-center py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${m.ctaStyle}`}
                >
                  {m.cta}
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 比較テーブル（PC） */}
        <motion.div
          initial={{ y: 24 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-10 hidden sm:block overflow-hidden rounded-2xl border border-[#f5f0eb]/8"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#1e1e1e]">
                <th className="py-3 px-4 text-left text-xs text-[#5a5248] uppercase tracking-widest font-medium w-1/4">比較項目</th>
                <th className="py-3 px-4 text-center text-[#e8702a] text-xs font-semibold">チェンジ55</th>
                <th className="py-3 px-4 text-center text-[#c9a84c] text-xs font-semibold">チェンジ65</th>
                <th className="py-3 px-4 text-center text-[#9a9289] text-xs font-semibold">55削式</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-[#161616]" : "bg-[#1a1a1a]"}>
                  <td className="py-3 px-4 text-xs text-[#5a5248] uppercase tracking-wide">{row.label}</td>
                  {row.keys.map((val, j) => (
                    <td key={j} className="py-3 px-4 text-center text-xs text-[#c0b8b0]">{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
