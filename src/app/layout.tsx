import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Global Vision",
  description: "A refined multinational-grade digital portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-10">{children}</main>
        <footer className="bg-gray-900 text-white text-center py-4 text-sm">
          © {new Date().getFullYear()} Global Vision. Designed with precision.
        </footer>
      </body>
    </html>
  );
}
