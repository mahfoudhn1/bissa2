import type { Metadata } from "next";
import { Cairo } from "next/font/google";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });

export const metadata: Metadata = {
  title: { default: "بيسا للبيئة", template: "%s | Bissa Environnement" },
};

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="ar" dir="rtl" className="site-ar" style={{ fontFamily: `${cairo.style.fontFamily}, Tahoma, Arial, sans-serif` }}>
      {children}
    </div>
  );
}
