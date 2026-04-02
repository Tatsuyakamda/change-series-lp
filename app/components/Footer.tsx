"use client";

// ▼▼▼ 各リンクURLをここに入力してください ▼▼▼
const tokushohouUrl = "#"; // 特定商取引法に基づく表記ページURL
const privacyUrl    = "#"; // プライバシーポリシーページURL
const contactUrl    = "#"; // お問い合わせページURL（BASE の問い合わせフォームなど）
// ▲▲▲ ここまで ▲▲▲

const footerLinks = [
  { label: "特定商取引法", href: tokushohouUrl },
  { label: "プライバシー", href: privacyUrl    },
  { label: "お問い合わせ", href: contactUrl    },
];

export default function Footer() {
  return (
    <footer className="py-10 bg-[#0a0a0a] border-t border-[#f5f0eb]/5">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e8702a]" />
          <span className="text-xs font-bold tracking-[0.2em] text-[#f5f0eb] uppercase">Change Series</span>
        </div>
        {/* ▼ 年号は必要に応じて更新してください */}
        <p className="text-xs text-[#3a3a3a]">© 2025 Change Series. All rights reserved.</p>
        <div className="flex gap-4">
          {footerLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-xs text-[#3a3a3a] hover:text-[#7a7268] transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
