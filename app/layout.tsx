import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google"; // Optimized fonts
import "./globals.css";
import Navbar from "@/components/Navbar";

// Setup primary sans font
const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

// Setup monospaced font for code/terminal
const jetbrains = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: "WaveDrive | Future of Gesture Control",
  description: "Next-generation human-machine interface for remote vehicle control.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} ${jetbrains.variable} font-sans bg-black text-white antialiased`}>
        
        {/* Global Navigation stays mounted during page transitions */}
        <Navbar />
        
        {/* Main Content Area
            pt-16 compensates for the fixed height of the Navbar (h-16)
        */}
        <main className="pt-16 min-h-screen flex flex-col">
          {children}
        </main>

        {/* System Status Footer (Optional) */}
        <footer className="py-8 border-t border-zinc-900 bg-zinc-950">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase">
            <span>WaveDrive Protocol v2.0.4</span>
            <div className="flex gap-6">
              <span className="hover:text-blue-500 cursor-pointer transition-colors">Documentation</span>
              <span className="hover:text-blue-500 cursor-pointer transition-colors">Privacy</span>
            </div>
            <span className="animate-pulse text-blue-900">System Nominal</span>
          </div>
        </footer>

      </body>
    </html>
  );
}