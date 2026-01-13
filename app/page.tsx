"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Terminal, Code2, ShoppingCart, ArrowRight, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Live Control Console",
    description: "Experience real-time gesture-based driving with low-latency binary streaming.",
    icon: Terminal,
    href: "/console",
    color: "text-blue-500",
    delay: 0.1,
  },
  {
    title: "Smart Codebase",
    description: "Customize your gesture logic or let AI assist you in creating a smarter drive.",
    icon: Code2,
    href: "/compiler",
    color: "text-purple-500",
    delay: 0.2,
  },
  {
    title: "Hardware Kits",
    description: "Get high-quality Raspberry Pi car kits to build your own gesture-controlled car.",
    icon: ShoppingCart,
    href: "/kit",
    color: "text-green-500",
    delay: 0.3,
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-black px-4 overflow-hidden">
      
      {/* Hero Section */}
      <section className="text-center mb-16 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 relative"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-xs font-mono mb-6">
            <Zap size={14} className="fill-current" />
            <span>VERSION 2.0 LIVE</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 uppercase italic">
            Wave<span className="text-blue-600">Drive</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            The ultimate bridge between human gesture and machine motion. 
            Control hardware with the flick of a wrist.
          </p>
        </motion.div>

        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />
      </section>

      {/* Feature Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl w-full">
        {features.map((feature) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: feature.delay }}
          >
            <Link href={feature.href}>
              <Card className="group bg-zinc-950 border-zinc-800 hover:border-blue-500/50 transition-all duration-300 h-full relative overflow-hidden">
                <CardHeader>
                  <div className={`mb-4 p-3 rounded-xl bg-zinc-900 w-fit group-hover:scale-110 transition-transform ${feature.color}`}>
                    <feature.icon size={28} />
                  </div>
                  <CardTitle className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-zinc-400 text-base mb-6">
                    {feature.description}
                  </CardDescription>
                  <div className="flex items-center text-sm font-bold text-blue-500 gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    LAUNCH {feature.title.split(' ')[0].toUpperCase()} <ArrowRight size={16} />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </section>

      {/* Stats Footer */}
      <footer className="mt-20 py-10 border-t border-zinc-900 w-full max-w-7xl flex flex-wrap justify-center gap-12 text-zinc-500 font-mono text-xs uppercase tracking-[0.2em]">
        <div className="flex flex-col items-center">
          <span className="text-white text-xl font-bold mb-1">50ms</span>
          <span>Target Latency</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-white text-xl font-bold mb-1">Binary</span>
          <span>Data Stream</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-white text-xl font-bold mb-1">Edge</span>
          <span>AI Processing</span>
        </div>
      </footer>
    </div>
  );
}