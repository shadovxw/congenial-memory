"use client";

import React, { useState } from "react";
import { useSocket } from "@/hooks/useSocket";
import WebcamFeed from "@/components/console/WebcamFeed";
import RPiFeed from "@/components/console/RPiFeed";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Wifi, ShieldCheck, Activity, Laptop } from "lucide-react";

export default function ConsolePage() {
  const { command, isConnected, isRegistered, registerIP } = useSocket();
  const [ipInput, setIpInput] = useState("");

  const handleRegister = () => {
    if (ipInput.match(/^(\d{1,3}\.){3}\d{1,3}$/)) {
      registerIP(ipInput);
    } else {
      alert("Please enter a valid IP address (e.g., 192.168.1.5)");
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 p-4 lg:p-8">
      {/* Header Section */}
      <header className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-mono text-blue-500 uppercase tracking-tighter">System Active</span>
          </div>
          <h1 className="text-4xl font-black tracking-tighter italic uppercase">
            WaveDrive <span className="text-blue-500">Console</span>
          </h1>
        </div>

        <div className="flex gap-3">
          <Badge variant={isConnected ? "default" : "destructive"} className="h-8">
            <Wifi className="mr-2 h-3 w-3" />
            {isConnected ? "Backend Live" : "Backend Offline"}
          </Badge>
          <Badge variant={isRegistered ? "outline" : "secondary"} className="h-8 border-blue-500 text-blue-400">
            <ShieldCheck className="mr-2 h-3 w-3" />
            {isRegistered ? "Car Linked" : "No Car Found"}
          </Badge>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Visual Feeds (7/12 width) */}
        <div className="lg:col-span-7 space-y-6">
          <WebcamFeed />
          <RPiFeed />
        </div>

        {/* Right Column: Controls & Data (5/12 width) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* IP Registration Card */}
          {!isRegistered && (
            <Card className="bg-zinc-950 border-zinc-800 border-2">
              <CardHeader>
                <CardTitle className="text-sm font-mono text-zinc-400 uppercase">Hardware Link</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-zinc-500">Enter your Raspberry Pi local IP to bridge the gesture stream.</p>
                <div className="flex gap-2">
                  <Input 
                    placeholder="192.168.1.XX" 
                    value={ipInput}
                    onChange={(e) => setIpInput(e.target.value)}
                    className="bg-zinc-900 border-zinc-700 font-mono"
                  />
                  <Button onClick={handleRegister} variant="secondary">Link</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* AI Detection Card */}
          <Card className="bg-zinc-950 border-zinc-800 border-2 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity size={80} />
            </div>
            <CardHeader>
              <CardTitle className="text-sm font-mono text-zinc-400 uppercase">Gesture Logic Result</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={command}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-6xl font-black text-blue-500 tracking-tighter"
                >
                  {command || "IDLE"}
                </motion.div>
              </AnimatePresence>
              <div className="mt-4 flex gap-2">
                 <Badge variant="secondary" className="bg-blue-500/10 text-blue-500 border-none font-mono">
                   CONFIDENCE: 98.2%
                 </Badge>
              </div>
            </CardContent>
          </Card>

          {/* System Diagnostics */}
          <Card className="bg-zinc-900/30 border-zinc-800 border-2">
            <CardHeader>
              <CardTitle className="text-sm font-mono text-zinc-400 uppercase">Telemetry</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 font-mono text-[10px]">
              <div className="flex justify-between items-center py-1 border-b border-zinc-800">
                <span className="text-zinc-500 flex items-center gap-2"><Laptop size={12}/> Browser Engine</span>
                <span className="text-blue-400">V8 Next.js Runtime</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-zinc-800">
                <span className="text-zinc-500 flex items-center gap-2"><Wifi size={12}/> Connection Type</span>
                <span className="text-blue-400">WebSocket (Binary)</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-zinc-500 flex items-center gap-2"><ShieldCheck size={12}/> Security State</span>
                <span className="text-green-500">Encrypted Tunnel</span>
              </div>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}