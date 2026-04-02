"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useRef } from "react";

/**
 * ============================================================
 *  釣果データ（本番差し替えはここを編集）
 * ============================================================
 *
 *  各フィールドの説明:
 *    src     : 画像パス。public/images/catches/ に配置してください
 *              ファイル名は連番でなくてもOK（例: "bass-01.jpg"）
 *    species : グリッドに表示される魚種名
 *    setup   : シンカーセッティング。tagColors に定義した値と一致させるとタグに色が付きます
 *    water   : "淡水" または "海水"（フィルタータグに連動）
 *    note    : 画像タップ時に展開されるひとことコメント。空文字でも可。
 *
 *  枚数は自由に増減できます。グリッドは自動で 2/3/4 カラムに対応します。
 * ============================================================
 */
// ▼▼▼ ここを実際の釣果写真・内容に差し替えてください ▼▼▼
// - src  : public/images/catches/ に入れた画像ファイル名に合わせる
// - species / setup / water / note : 実釣内容に合わせて自由に書き換え
// - 行の追加・削除・並び替えも自由（グリッドは自動対応）
const catches = [
  // 01 -------------------------------------------------------
  { src: "/images/catches/01.jpg", species: "ナマズ",             setup: "ノーシンカー", water: "淡水", note: "ボトム直撃で喰わせた一匹" },
  // 02 -------------------------------------------------------
  { src: "/images/catches/02.jpg", species: "ブラックバス",       setup: "+7g",          water: "淡水", note: "オカッパリ遠投でのヒット" },
  // 03 -------------------------------------------------------
  { src: "/images/catches/03.jpg", species: "シーバス",           setup: "+8g",          water: "海水", note: "港湾のボトムをスロー巻き" },
  // 04 -------------------------------------------------------
  { src: "/images/catches/04.jpg", species: "チヌ",               setup: "+7g",          water: "海水", note: "干潟フラットでの良型" },
  // 05 -------------------------------------------------------
  { src: "/images/catches/05.jpg", species: "マダイ",             setup: "+8g",          water: "海水", note: "イレギュラーバイトで仕留めた" },
  // 06 -------------------------------------------------------
  { src: "/images/catches/06.jpg", species: "メバル",             setup: "ノーシンカー", water: "海水", note: "スローフォールに反応" },
  // 07 -------------------------------------------------------
  { src: "/images/catches/07.jpg", species: "イカ",               setup: "+3g",          water: "海水", note: "エギングライクに誘ったら" },
  // 08 -------------------------------------------------------
  { src: "/images/catches/08.jpg", species: "フラットフィッシュ", setup: "+8g",          water: "海水", note: "ボトムバンプで誘い出す" },
  // 09 -------------------------------------------------------
  { src: "/images/catches/09.jpg", species: "カショーロ",         setup: "+7g",          water: "淡水", note: "遠征フィールドでの記録" },
  // 10 -------------------------------------------------------
  { src: "/images/catches/10.jpg", species: "ブラックバス",       setup: "+8g",          water: "淡水", note: "冬のディープ狙いで" },
  // 11 -------------------------------------------------------
  { src: "/images/catches/11.jpg", species: "シーバス",           setup: "ノーシンカー", water: "海水", note: "表層系を外してボトムで" },
  // 12 -------------------------------------------------------
  { src: "/images/catches/12.jpg", species: "チヌ",               setup: "+3g",          water: "海水", note: "ワームとは違う喰わせ方" },
];
// ▲▲▲ ここまで ▲▲▲

/**
 *  フィルタータグ
 *  - "すべて" は固定。その後ろに表示したいタグを追加してください。
 *  - water フィールドの値（"淡水"/"海水"）または setup フィールドの値と一致させると絞り込みが動作します。
 */
const allTags = ["すべて", "淡水", "海水", "ノーシンカー", "+7g", "+8g"];

/**
 *  タグの色定義
 *  新しい setup 値（例: "+5g"）を追加したら、ここにも同じキーで色を追加してください。
 *  定義がないタグはグレーで表示されます（フォールバック色あり）。
 */
const tagColors: Record<string, string> = {
  淡水:         "bg-blue-900/40 text-blue-300 border-blue-700/30",
  海水:         "bg-teal-900/40 text-teal-300 border-teal-700/30",
  ノーシンカー: "bg-[#c9a84c]/10 text-[#c9a84c] border-[#c9a84c]/25",
  "+3g":        "bg-orange-900/30 text-orange-300 border-orange-700/30",
  "+7g":        "bg-[#e8702a]/10 text-[#e8702a] border-[#e8702a]/25",
  "+8g":        "bg-[#e8702a]/15 text-[#e8702a] border-[#e8702a]/30",
};

function CatchCard({ item, index }: { item: typeof catches[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.07, ease: "easeOut" }}
      className="catch-card relative rounded-xl overflow-hidden bg-[#1a1a1a] border border-[#f5f0eb]/6 cursor-pointer"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="relative aspect-square">
        <Image
          src={item.src}
          alt={`${item.species}の釣果`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* 拡大アイコン */}
        <motion.div
          animate={expanded ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
          className="absolute inset-0 flex items-center justify-center bg-black/40"
        >
          <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
            </svg>
          </div>
        </motion.div>

        {/* 魚種・ウォータータイプ */}
        <div className="absolute bottom-2 left-2 right-2">
          <div className="flex flex-wrap gap-1 mb-1">
            <span className={`text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded-full border ${tagColors[item.water] ?? "bg-gray-800/50 text-gray-300 border-gray-600/30"}`}>
              {item.water}
            </span>
            <span className={`text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded-full border ${tagColors[item.setup] ?? "bg-gray-800/50 text-gray-300 border-gray-600/30"}`}>
              {item.setup}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-white leading-tight">{item.species}</p>
        </div>
      </div>

      {/* 展開コメント */}
      <motion.div
        animate={expanded ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="px-3 py-2.5 bg-[#1e1e1e]">
          <p className="text-xs text-[#9a9289]">{item.note || "—"}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function CatchesSection() {
  const [activeTag, setActiveTag] = useState("すべて");
  const scrollRef = useRef<HTMLDivElement>(null);

  const filtered = catches.filter((c) => {
    if (activeTag === "すべて") return true;
    if (activeTag === "淡水" || activeTag === "海水") return c.water === activeTag;
    return c.setup === activeTag;
  });

  return (
    <section id="catches" className="py-16 sm:py-24 bg-[#111111] relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#c9a84c] opacity-[0.04] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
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

        {/* フィルタータグ */}
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto pb-1 mb-7 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`flex-shrink-0 text-xs px-4 py-1.5 rounded-full border transition-all duration-200 ${
                activeTag === tag
                  ? "bg-[#e8702a] border-[#e8702a] text-white"
                  : "bg-transparent border-[#f5f0eb]/15 text-[#9a9289] hover:border-[#e8702a]/40 hover:text-[#f5f0eb]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* グリッド */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filtered.map((item, i) => (
            <CatchCard key={item.src} item={item} index={i} />
          ))}
        </div>

        {/* 補足 */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center text-xs text-[#5a5248] mt-8"
        >
          ※ 画像をタップすると釣果コメントを表示
        </motion.p>
      </div>
    </section>
  );
}
