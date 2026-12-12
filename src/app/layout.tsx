import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { common } from "@/content/common";

import Footer from "./components/Footer";
import { NotificationProvider } from "./components/NotificationProvider";
import Header from "./components/header/Header";
import "./global.css";

const inter = localFont({
  src: "../../public/fonts/inter-variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  fallback: [
    "Segoe UI Variable Text",
    "Segoe UI",
    "system-ui",
    "-apple-system",
    "sans-serif",
  ],
});

export const metadata: Metadata = {
  applicationName: common.brand.name,
  title: {
    default: "UastJi — CRM для тренеров и студий",
    template: "%s — UastJi",
  },
  description: common.brand.description,
  keywords: [
    "CRM для тренеров",
    "учёт клиентов",
    "абонементы",
    "списание занятий",
    "фитнес CRM",
    "UastJi",
  ],
  authors: [{ name: "UastJi" }],
  creator: "UastJi",
  referrer: "no-referrer",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-snippet": -1,
      "max-image-preview": "none",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: common.brand.name,
    title: "UastJi — CRM для тренеров и студий",
    description: common.brand.description,
  },
  twitter: {
    card: "summary",
    title: "UastJi — CRM для тренеров и студий",
    description: common.brand.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f8fd",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${inter.variable} h-full overscroll-none`}>
      {/*<--- overscroll-none❗*/}
      <body className="flex min-h-full flex-col overscroll-none bg-[var(--u-color-canvas)] text-[var(--u-color-ink)] antialiased">
        {/*<--- overscroll-none❗*/}
        <NotificationProvider>
          <main className="flex flex-1 flex-col">{children}</main>
        </NotificationProvider>
      </body>
    </html>
  );
}
