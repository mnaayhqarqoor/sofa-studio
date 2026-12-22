import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filePath = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filePath);

/**
 * إعداد البناء / التطوير / النشر إلى GitHub Pages.
 * ----------------------------------------------------------------------------
 * لماذا ملف إعداد ثانٍ؟
 *  - جذر المشروع (root, "src") هو مجلّد المصدر، وقالب Vite اسمه src/index.html.
 *  - الناتج dist/index.html (ملف واحد مستقل) يُنسخ بعد البناء إلى index.html في
 *    جذر المستودع، ليكون هو الموقع المنشور مباشرةً على GitHub Pages دون أي بناء.
 *  - إعداد التطوير الأصلي (vite.config.ts) يبقى كما هو للاختبارات والأدوات.
 *
 * المكوّنات (React + Tailwind + دمج الملفات في ملف واحد) مطابقة لـ vite.config.ts.
 */
export default defineConfig({
  root: "src",
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
});
