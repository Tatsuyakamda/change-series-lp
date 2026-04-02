"use client";

import { motion } from "framer-motion";

const demerits = [
  {
    issue: "フックがラインを拾うことがある",
    context: "テンションが抜けたタイミングに発生しやすい。スラックを意識したリトリーブで対処できる。",
  },
  {
    issue: "フリーフォールで挟まりやすい場合がある",
    context: "フォール中のテンションが緩いと起こりやすい。テンションフォールを基本にすると安定する。",
  },
  {
    issue: "キャスト時に回ることがある",
    context: "特に風が強い日や軽量セッティング時に発生。接続のセッティングと投げ方の工夫で抑えられる。",
  },
  {
    issue: "柔らかいウィードの塊は苦手",
    context: "密なウィードに絡むと動きが止まる。ハードボトムや根回りに強みを発揮するルアー。",
  },
  {
    issue: "セッティングによって微調整が必要",
    context: "「変えられる」ゆえに初期設定が要る。ただし、その調整の過程こそが釣りを深くする。",
  },
];

export default function HonestSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#111111] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14"
        >
          <div className="section-divider" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f5f0eb] mb-4 text-center">
            正直に伝えること
          </h2>
          <p className="text-sm sm:text-base text-[#7a7268] max-w-lg mx-auto leading-relaxed text-center">
            「万能ルアー」という言葉は使わない。
            <br />
            クセはある。でも、それを知って使い込むほど武器になる。
          </p>
        </motion.div>

        {/* 上部の引用 */}
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative mb-10 pl-5 border-l-2 border-[#c9a84c]"
        >
          <p className="text-base sm:text-lg text-[#c9a84c] font-medium leading-relaxed italic">
            "便利ルアーではなく、操る楽しさがある。<br />
            使い込むほど、手に馴染んでいく。"
          </p>
        </motion.blockquote>

        {/* デメリットリスト */}
        <div className="space-y-3">
          {demerits.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: i * 0.09, ease: "easeOut" }}
              className="p-5 rounded-xl bg-[#1a1a1a]/50 border border-[#f5f0eb]/5"
            >
              <div className="flex items-start gap-3">
                {/* 注意アイコン */}
                <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full border border-[#c9a84c]/40 flex items-center justify-center">
                  <svg className="w-3 h-3 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#f5f0eb]/80 mb-1">{d.issue}</p>
                  <p className="text-xs text-[#6a6258] leading-relaxed">{d.context}</p>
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
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-[#1e1a0e] to-[#1a1a1a] border border-[#c9a84c]/20"
        >
          <p className="text-sm sm:text-base text-[#d4b96a] leading-relaxed">
            チェンジシリーズは「誰でも簡単に釣れる」ルアーではありません。
            <br className="hidden sm:block" />
            でも、使い込んだ先にある"自分だけのセッティング"を見つけた時、
            <br className="hidden sm:block" />
            このルアーは最高の武器に変わる。
          </p>
        </motion.div>
      </div>
    </section>
  );
}
