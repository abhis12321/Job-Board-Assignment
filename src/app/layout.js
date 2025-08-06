import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster, ToastProvider } from "@/components/toast/toastProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Job Board App",
  description: "A full-stack job board application built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastProvider>
          {children}
          <Toaster />
        </ToastProvider>
      </body>
    </html>
  );
}
