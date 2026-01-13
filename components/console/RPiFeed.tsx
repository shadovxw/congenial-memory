"use client";

import React from "react";
import { useSocket } from "@/hooks/useSocket";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, WifiOff } from "lucide-react";
import { motion } from "framer-motion";

export default function RPiFeed() {
  const { rpiFrame, isConnected } = useSocket();

  return (
    <Card className="overflow-hidden border-2 shadow-xl bg-zinc-950 text-white h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Cpu size={18} className="text-blue-400" />
          Remote RPi Feed
        </CardTitle>
        <Badge variant={rpiFrame ? "default" : "outline"} className={rpiFrame ? "bg-blue-600" : ""}>
          {rpiFrame ? "Live" : "No Signal"}
        </Badge>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
          {rpiFrame ? (
            <>
              {/* The actual video frame from the car */}
              <img
                src={rpiFrame}
                alt="Raspberry Pi Feed"
                className="w-full h-full object-cover"
              />
              {/* Interactive "Scanning" Overlay */}
              <motion.div 
                initial={{ top: "-100%" }}
                animate={{ top: "100%" }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 w-full h-[2px] bg-blue-500/30 shadow-[0_0_15px_blue] z-10"
              />
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 text-zinc-600">
              <WifiOff size={48} />
              <p className="text-sm font-mono">WAITING FOR RPI STREAM...</p>
            </div>
          )}
        </div>
        
        <div className="p-4 bg-zinc-900/50 border-t border-zinc-800">
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
            <span>BITRATE: {rpiFrame ? "2.4 Mbps" : "0 Kbps"}</span>
            <span>LATENCY: {isConnected ? "< 50ms" : "--"}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}