"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Terminal, 
  Code2, 
  Box, 
  Home, 
  Menu, 
  X, 
  ShoppingCart,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Console", href: "/console", icon: Terminal },
  { name: "Codebase", href: "/compiler", icon: Code2 },
  { name: "Kits", href: "/kit", icon: Box },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav className="fixed top-0 w-full z-[100] border-b border-zinc-900 bg-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
              <Zap size={20} className="fill-current text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">
              Wave<span className="text-blue-500">Drive</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "gap-2 font-mono text-xs uppercase tracking-widest hover:text-blue-400 transition-colors",
                      isActive ? "text-blue-500 bg-blue-500/5" : "text-zinc-400"
                    )}
                  >
                    <item.icon size={16} />
                    {item.name}
                  </Button>
                </Link>
              );
            })}
            
            <div className="ml-4 pl-4 border-l border-zinc-800 flex items-center gap-4">
              <Link href="/cart">
                <Button variant="outline" size="icon" className="relative border-zinc-800 bg-zinc-900">
                  <ShoppingCart size={18} />
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    0
                  </span>
                </Button>
              </Link>
              <Button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6">
                LOGIN
              </Button>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-950 border-b border-zinc-900 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.href}
                  className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors py-2"
                >
                  <item.icon size={20} />
                  <span className="font-mono text-sm uppercase tracking-widest">{item.name}</span>
                </Link>
              ))}
              <Button className="w-full bg-blue-600 mt-4">LOGIN</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}