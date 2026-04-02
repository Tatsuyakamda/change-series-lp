"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

/**
 * ============================================================
 *  FAQ データ（本番差し替えはここを編集）
 * ============================================================
 *
 *  - 質問・回答は自由に追加・削除・並び替えできます。
 *  - 最低5問を推奨。増やしても自動でアコーディオンに並びます。
 *  - 納期・在庫状況など変動する情報は最新の内容に差し替えてください。
 * ============================================================
 */
const faqs = [
  {
    q: "小さいルアーで大きい魚は釣れますか？",
    a: "釣れます。チェンジシリーズはマダイ・シーバス・大型ナマズなど、サイズを超えた実績が多数あります。魚はシルエットだけで判断しません。アクション・フォール・ボトムでの姿勢が喰わせを引き出します。むしろ小さいシルエットが反応を生むことも多い。",
  },
  {
    q: "フックが絡みやすいと聞きましたが？",
    a: "フリーフォール中にラインを拾うことがあります。ただし、テンションフォールを意識するだけで大きく改善します。慣れてしまえば気にならなくなる程度のクセです。「知って使う」ことで対処できます。",
  },
  {
    q: "初心者でも使えますか？",
    a: "使えます。ただし「変えられるルアー」ゆえに、最初は基本セッティング（ノーシンカーまたは+3g）からスタートするのをおすすめします。セッティングの幅は、慣れてから広げていけばいい。最初の1本としては55削式が入りやすいです。",
  },
  {
    q: "根掛かりしにくいですか？",
    a: "ボトムで自立する設計のため、一般的なルアーよりは根掛かりリスクを抑えやすいです。ただし、ゴロタや入り組んだ岩場ではやはりリスクはあります。ストラクチャーの形状を意識したリトリーブで対処してください。",
  },
  {
    q: "納期はどのくらいかかりますか？",
    // ▼▼▼ 納期・在庫状況を実態に合わせて書き換えてください ▼▼▼
    a: "在庫がある場合、ご注文から3〜5営業日以内に発送しています。ハンドメイドモデル（チェンジ55・チェンジ65）は手作業による生産のため、在庫状況によって多少お待ちいただく場合があります。最新の在庫状況はショップページにてご確認ください。",
    // ▲▲▲ ここまで ▲▲▲
  },
  {
    q: "淡水と海水で同じルアーを使っていいですか？",
    a: "使用後は真水でしっかり洗い流してください。フックや金属パーツに錆が入りやすくなります。塩抜きをしっかり行えば、どちらでも問題なく使えます。",
  },
];

function FAQItem({ item, index }: { item: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: "easeOut" }}
      className="border-b border-[#f5f0eb]/8 last:border-none"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
      >
        <div className="flex items-start gap-3">
          <span className="flex-shrink-0 mt-0.5 text-xs font-bold text-[#e8702a]">Q.</span>
          <span className="text-sm sm:text-base font-medium text-[#e8e0d5] group-hover:text-[#f5f0eb] transition-colors duration-200">
            {item.q}
          </span>
        </div>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="flex-shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-[#7a7268] group-hover:text-[#e8702a] transition-colors duration-200"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="flex gap-3 pb-5 pl-6">
              <span className="flex-shrink-0 text-xs font-bold text-[#c9a84c]">A.</span>
              <p className="text-xs sm:text-sm text-[#7a7268] leading-relaxed">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#0d0d0d] relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <div className="section-divider" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f5f0eb] mb-4">
            よくある質問
          </h2>
          <p className="text-sm text-[#7a7268]">
            購入前の不安をすべて解消してから、選んでください。
          </p>
        </motion.div>

        <div className="bg-[#1a1a1a]/50 border border-[#f5f0eb]/7 rounded-2xl px-4 sm:px-8">
          {faqs.map((f, i) => (
            <FAQItem key={i} item={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
