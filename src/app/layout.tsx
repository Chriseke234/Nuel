import type { Metadata } from "next";
import { Syne, Space_Grotesk } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NuelVisuals | Video Editor & Graphic Designer",
  description: "Portfolio of NuelVisuals, a creative video editor and graphic designer. Turning raw footage and blank canvases into stories people remember.",
  keywords: [
    "video editor",
    "graphic designer",
    "motion graphics",
    "branding",
    "NuelVisuals",
    "freelancer",
    "content creation"
  ],
  authors: [{ name: "NuelVisuals" }],
  openGraph: {
    title: "NuelVisuals | Video Editor & Graphic Designer",
    description: "Portfolio of NuelVisuals, a creative video editor and graphic designer. Turning raw footage and blank canvases into stories people remember.",
    type: "website",
    locale: "en_US",
    siteName: "NuelVisuals",
  },
  twitter: {
    card: "summary_large_image",
    title: "NuelVisuals | Video Editor & Graphic Designer",
    description: "Portfolio of NuelVisuals, a creative video editor and graphic designer. Turning raw footage and blank canvases into stories people remember.",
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
      className={`${syne.variable} ${spaceGrotesk.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white font-tech">
        {children}
      </body>
    </html>
  );
}
