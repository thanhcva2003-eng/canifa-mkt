import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CANIFA · Ấm Trọn Mùa Đông, Đẹp Trọn Chất Riêng",
  description:
    "Hành lang thời trang mùa đông 3D của CANIFA Patterns of Life. Khám phá chất liệu Woolmark, Warm Plus, Lông vũ 100%, Đồ nỉ gia đình và 4 phong cách phối đồ mùa lạnh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={roboto.variable}>
      <body className="bg-[#faf6f0] text-[#3b2322] antialiased">{children}</body>
    </html>
  );
}
