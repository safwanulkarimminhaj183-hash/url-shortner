import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Trim — High Performance URL Shortener",
  description: "Next-generation link shortening, analytics, and QR code engine built with Next.js and MongoDB.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fontSans.variable} dark antialiased`}>
      <body className="min-h-screen bg-[#07090E] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}
