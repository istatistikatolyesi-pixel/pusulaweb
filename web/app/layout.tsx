import type { Metadata } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ToastProvider } from "@/contexts/ToastContext";
import ToastContainer from "@/components/Toast";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pusula — Kendini Tanı, Yönünü Bul",
    template: "%s | Pusula",
  },
  description: "Psikoloji temelli testlerle kendini keşfet. İlişkiler, kariyer, zihinsel sağlık ve daha fazlası için 30+ test. Pusula Kids ile çocuğunu anla.",
  keywords: ["psikoloji testi", "kişilik testi", "kendini keşfet", "kariyer testi", "bağlanma stili", "pusula"],
  authors: [{ name: "İstatistik Atölyesi" }],
  creator: "İstatistik Atölyesi",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://pusula.app",
    siteName: "Pusula",
    title: "Pusula — Kendini Tanı, Yönünü Bul",
    description: "Psikoloji temelli testlerle kendini keşfet. İlişkiler, kariyer, zihinsel sağlık ve daha fazlası için 30+ test.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pusula — Kendini Tanı, Yönünü Bul",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pusula — Kendini Tanı, Yönünü Bul",
    description: "Psikoloji temelli testlerle kendini keşfet.",
    images: ["/og-image.png"],
  },
  manifest: "/manifest.json",
  themeColor: "#7c3aed",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="tr">
        <body
          className={`${openSans.variable} ${poppins.variable} font-sans antialiased`}
        >
          <ToastProvider>
            {children}
            <ToastContainer />
          </ToastProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
