/**
 * ダミー画像プレースホルダーを生成するスクリプト
 * 実行: node scripts/generate-placeholders.mjs
 */

import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";

const publicDir = join(process.cwd(), "public");
const imagesDir = join(publicDir, "images");
const catchesDir = join(imagesDir, "catches");

mkdirSync(imagesDir, { recursive: true });
mkdirSync(catchesDir, { recursive: true });

function svgPlaceholder(label, bgColor = "#1a1a1a", textColor = "#c9a84c", w = 800, h = 600) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${bgColor}"/>
  <rect x="0" y="${h - 4}" width="${w}" height="4" fill="#e8702a" opacity="0.4"/>
  <text x="${w / 2}" y="${h / 2 - 12}" text-anchor="middle" font-family="sans-serif" font-size="18" fill="${textColor}" font-weight="bold">${label}</text>
  <text x="${w / 2}" y="${h / 2 + 16}" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5a5248">画像を差し替えてください</text>
  <text x="${w / 2}" y="${h / 2 + 36}" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#3a3a3a">${w} × ${h}</text>
</svg>`;
}

const mainImages = [
  { name: "change55.jpg", label: "チェンジ55", w: 800, h: 800 },
  { name: "change65.jpg", label: "チェンジ65", w: 800, h: 800 },
  { name: "change55-sakushiki.jpg", label: "チェンジ55削式", w: 800, h: 800 },
  { name: "change55-sinkers.jpg", label: "シンカーシステム", w: 1200, h: 525 },
];

mainImages.forEach(({ name, label, w, h }) => {
  const content = svgPlaceholder(label, "#161616", "#c9a84c", w, h);
  writeFileSync(join(imagesDir, name.replace(".jpg", ".svg")), content);
  // .jpg パスでも参照できるよう同名で SVG を保存（開発確認用）
  writeFileSync(join(imagesDir, name), content);
  console.log(`Created: public/images/${name}`);
});

const catchSpecies = [
  "ナマズ", "ブラックバス", "シーバス", "チヌ",
  "マダイ", "メバル", "イカ", "フラットフィッシュ",
  "カショーロ", "ブラックバス2", "シーバス2", "チヌ2",
];

catchSpecies.forEach((species, i) => {
  const num = String(i + 1).padStart(2, "0");
  const name = `${num}.jpg`;
  const content = svgPlaceholder(species, "#121212", "#e8702a", 600, 600);
  writeFileSync(join(catchesDir, name), content);
  console.log(`Created: public/images/catches/${name}`);
});

console.log("\n✓ プレースホルダー画像を生成しました。");
console.log("  実際の画像と差し替える際は同じパス・ファイル名で上書きしてください。");
