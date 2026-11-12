import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/app/components/SmoothScroll";
import Preloader from "@/app/components/Preloader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://digihighsolutions.com'),
  title: "DigiHigh Solutions - Digital Marketing & Technology Agency",
  description: "Transform your business with cutting-edge digital marketing, innovative technology solutions, and AI-powered strategies. Expert services in social media management, SEO, website development, and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-[#FAF7F2] text-[#18181B] overflow-x-hidden max-w-full">
        {/* Synchronous script to clean browser extension attributes before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const clean = () => {
                    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
                    while(walker.nextNode()) {
                      const el = walker.currentNode;
                      const attrs = Array.from(el.attributes);
                      for (const attr of attrs) {
                        if (attr.name.startsWith('bis_') || attr.name.startsWith('__processed_')) {
                          el.removeAttribute(attr.name);
                        }
                      }
                    }
                  };
                  clean();
                } catch (e) {}
              })();
            `,
          }}
        />
        <Preloader />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
