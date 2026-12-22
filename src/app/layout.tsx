import { SiteDocument } from "@/components/language-switcher";
import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./globals.css";
import "@/components/header-background.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://takeruf.com"),
  authors: [{ name: "Takeru", url: "https://github.com/TakeruF" }],
  creator: "Takeru",
  publisher: "Takeru",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};
export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument
      head={
        <head>
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(){try{var t=localStorage.getItem("takeru-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}})()`,
            }}
          />
          <script src="/site-disclosures.js" defer />
        </head>
      }
    >
      {children}
    </SiteDocument>
  );
}
