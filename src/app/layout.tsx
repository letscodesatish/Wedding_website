import type { Metadata } from "next";
import { Fraunces, Great_Vibes, Mulish } from "next/font/google";
import CursorFollower from "@/components/CursorFollower";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  weight: "variable",
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const mulish = Mulish({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Ansh Raj Verma & Sheetal | Wedding Invitation",
  description:
    "Join Ansh Raj Verma and Sheetal as they begin their forever — 3rd & 4th February 2027, Asha Garden, Kannauj.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${greatVibes.variable} ${mulish.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f8efe2] text-[#2b2018]">
        <CursorFollower />
        {children}
      </body>
    </html>
  );
}
