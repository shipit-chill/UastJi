import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./global.css";
import Footer from "./components/Footer";
import Header from "./components/header/Header";
import { NotificationProvider } from "./components/NotificationProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "UastJi — CRM для тренеров и студий",
    template: "%s — UastJi",
  },
  description:
    "UastJi — лёгкая CRM для тренеров и студий: клиенты, абонементы, списание занятий, история и Telegram-напоминания.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <NotificationProvider>
          <Header />

          <main className="flex flex-1 flex-col">{children}</main>

          <Footer />
        </NotificationProvider>
      </body>
    </html>
  );
}
