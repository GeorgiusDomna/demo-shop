import Image from "next/image";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { Cart } from "@/components/Cart";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Demo Shop"
};

export default function RootLayout({ children }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <header className="flex items-center justify-center px-8 sm:px-20 py-5">
          <div className="flex max-w-[1200px] w-full justify-end">
            <Cart />
          </div>
        </header>

        <div className="flex flex-col items-center font-sans min-h-screen p-8 sm:p-20">
          <main className="max-w-[1200px]">
            {children}
            <Toaster position="top-center" duration={2000} />
          </main>
        
          <footer className="mt-24 flex flex-col gap-2 items-center justify-center">
            <a
              className="flex items-center gap-2 hover:underline hover:underline-offset-4 text-[14px]"
              href="https://github.com/GeorgiusDomna"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image aria-hidden src="/github.svg" alt="github icon" width={22} height={22} />
              Created by GeorgiusDomna
            </a>
            <a
              className="flex items-center gap-2 hover:underline hover:underline-offset-4 text-[14px]"
              href="https://t.me/domaning"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image aria-hidden src="/telegram.svg" alt="telegram icon" width={22} height={22} />
              domaning
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}
