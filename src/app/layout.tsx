import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maven AI Lead Manager",
  description: "Professional AI Lead Intelligence Platform by Maven IT Hub",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900 flex h-screen overflow-hidden print:h-auto print:overflow-visible print:block">
        {/* Sidebar */}
        <Sidebar />        {/* Main Workspace */}
        <main className="flex-1 flex flex-col h-full bg-white overflow-y-auto print:h-auto print:overflow-visible print:block">
          {children}
        </main>
      </body>
    </html>
  );
}
