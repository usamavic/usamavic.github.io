import type { Metadata } from "next";
import { Cairo, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mohamed Osama Elhosieny | Tech Entrepreneur & AI Systems Architect",
  description:
    "Mohamed Osama Elhosieny (@moehussieny) — Tech Entrepreneur & AI Systems Architect building production AI platforms, full-stack applications (Next.js & Gemini API), and executive brand identities backed by 18+ years of aviation operations leadership.",
  openGraph: {
    title: "Mohamed Osama Elhosieny | Tech Entrepreneur & AI Systems Architect",
    description:
      "Production AI systems, full-stack applications, executive brand identities, and high-converting commercial campaigns.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${cairo.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#0A0B0E] text-[#F6F4EE] selection:bg-[#D4AF6A] selection:text-[#0A0B0E]">
        {children}
      </body>
    </html>
  );
}
