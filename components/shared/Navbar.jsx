"use client"; // Required for useState and interactivity

import { useState } from "react";
import Link from "next/link"; // Replaces react-router-dom Link
import { usePathname } from "next/navigation"; // Replaces useLocation
import { Menu, X, Terminal, Code, Home, Box, LogIn } from "lucide-react"; 
import { Button } from "@/components/ui/button"; // Using your new shadcn button

const menuItems = [
  { path: "/", icon: Home, text: "Home" },
  { path: "/console", icon: Terminal, text: "Console" },
  { path: "/compiler", icon: Code, text: "Codebase" },
  { path: "/kit", icon: Box, text: "Kit" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full z-50 border-b bg-background/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">W</span>
            </div>
            <span className="text-xl font-bold tracking-tight">WaveDrive</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active ? "text-primary bg-secondary" : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  <Icon size={18} />
                  {item.text}
                </Link>
              );
            })}
            <Button variant="default" size="sm" className="ml-4 gap-2">
              <LogIn size={16} /> Login
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden px-2 pt-2 pb-3 space-y-1 border-t">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-secondary"
            >
              {item.text}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}