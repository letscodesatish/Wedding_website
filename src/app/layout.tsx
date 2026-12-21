import type { Metadata } from "next";
import { Fraunces, Great_Vibes, Mulish, Yatra_One } from "next/font/google";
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

const yatraOne = Yatra_One({
  variable: "--font-yatra",
  subsets: ["devanagari", "latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anshwedssheetal.vercel.app"),
  title: "Ansh Raj Verma & Sheetal | Wedding Invitation",
  description:
    "Join Ansh Raj Verma and Sheetal as they begin their forever — 3rd & 4th February 2027, Asha Garden, Kannauj.",
  openGraph: {
    type: "website",
    url: "/",
    title: "Ansh weds Sheetal 💍",
    description:
      "4 February 2027 · Asha Garden, Kannauj. Tap to open the invitation.",
    images: [
      {
        url: "/preview.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Ansh weds Sheetal, 4 February 2027, Asha Garden, Kannauj",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/preview.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${greatVibes.variable} ${mulish.variable} ${yatraOne.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f8efe2] text-[#2b2018]">
        <CursorFollower />
        {children}
      </body>
    </html>
  );
}
