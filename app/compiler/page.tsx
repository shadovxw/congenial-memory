"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import PythonEditor from "@/components/editor/PythonEditor";
import SSHLogin from "@/components/editor/SSHLogin";
import { useSocket } from "@/hooks/useSocket";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { BookOpen, Terminal as TerminalIcon, ShieldCheck, ShieldAlert } from "lucide-react";

// Dynamically import SSHTerminal to avoid "self is not defined" SSR error
const SSHTerminal = dynamic(() => import("@/components/editor/SSHTerminal"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-zinc-950 flex items-center justify-center font-mono text-zinc-500 border border-zinc-800 rounded-lg">
      <div className="flex flex-col items-center gap-2">
        <div className="h-4 w-4 border-2 border-blue-500 border-t-transparent animate-spin rounded-full" />
        Initializing Terminal...
      </div>
    </div>
  ),
});

export default function CompilerPage() {
  const { isConnected, socketRef } = useSocket();
  const [isSshAuthenticated, setIsSshAuthenticated] = useState(false);

  // Listen for the success signal from the backend to flip the UI
  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    const handleOutput = (data: string) => {
      if (data.includes("CONNECTION ESTABLISHED")) {
        setIsSshAuthenticated(true);
      }
      if (data.includes("DISCONNECTED")) {
        setIsSshAuthenticated(false);
      }
    };

    socket.on("ssh_output", handleOutput);
    return () => {
      socket.off("ssh_output", handleOutput);
    };
  }, [socketRef]);

  return (
    <div className="min-h-screen bg-black p-4 lg:p-8">
      <div className="max-w-[1600px] mx-auto space-y-6">
        
        {/* Header section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              <span>WaveDrive-Core</span>
              <span>/</span>
              <span className="text-blue-500">bridge_v2</span>
              <span>/</span>
              <span>gesture_logic.py</span>
            </div>
            <h1 className="text-3xl font-black tracking-tighter italic uppercase text-white">
              Smart <span className="text-blue-500">Codebase</span>
            </h1>
          </div>

          <div className="flex items-center gap-4 pb-1">
            <div className="flex items-center gap-2 bg-zinc-900 px-3 py-1.5 rounded-md border border-zinc-800">
              {isSshAuthenticated ? (
                <ShieldCheck size={14} className="text-green-500" />
              ) : (
                <ShieldAlert size={14} className="text-zinc-500" />
              )}
              <span className="text-[10px] font-mono uppercase tracking-wider">
                {isSshAuthenticated ? "Tunnel Active" : "Tunnel Encrypted"}
              </span>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[75vh]">
          
          {/* Left: Code Editor */}
          <div className="lg:col-span-7 xl:col-span-8 h-full">
            <PythonEditor />
          </div>

          {/* Right: Terminal & Documentation */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6 h-full">
            <Tabs defaultValue="terminal" className="flex-1 flex flex-col">
              <TabsList className="grid w-full grid-cols-2 bg-zinc-900 border border-zinc-800 p-1">
                <TabsTrigger value="terminal" className="gap-2 font-mono text-[10px] uppercase tracking-wider">
                  <TerminalIcon size={14} /> Terminal
                </TabsTrigger>
                <TabsTrigger value="docs" className="gap-2 font-mono text-[10px] uppercase tracking-wider">
                  <BookOpen size={14} /> Docs
                </TabsTrigger>
              </TabsList>

              <TabsContent value="terminal" className="flex-1 mt-4 outline-none">
                <div className="h-full">
                  {isSshAuthenticated ? (
                    <SSHTerminal />
                  ) : (
                    <SSHLogin />
                  )}
                </div>
              </TabsContent>

              <TabsContent value="docs" className="flex-1 mt-4 outline-none">
                <Card className="bg-zinc-950 border-zinc-800 border-2 h-full overflow-hidden">
                  <ScrollArea className="h-full p-6">
                    <div className="space-y-6">
                      <section>
                        <h4 className="text-blue-500 font-mono text-xs uppercase mb-2 tracking-widest">Environment</h4>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Your code is synchronized with the Raspberry Pi via the 
                          <code className="text-blue-400 font-mono mx-1">/home/pi/wavedrive</code> 
                          directory.
                        </p>
                      </section>
                      <section className="space-y-3">
                        <h4 className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest">Global Objects</h4>
                        <div className="space-y-2">
                          <div className="p-2 bg-zinc-900 rounded border border-zinc-800 font-mono text-[10px]">
                            <p className="text-blue-400">sio.emit(&apos;drive&apos;, cmd)</p>
                            <p className="text-zinc-500 mt-1"># Sends move command to GPIO pins</p>
                          </div>
                          <div className="p-2 bg-zinc-900 rounded border border-zinc-800 font-mono text-[10px]">
                            <p className="text-blue-400">sio.on(&apos;rpi_feed&apos;, fn)</p>
                            <p className="text-zinc-500 mt-1"># Callback for camera stream</p>
                          </div>
                        </div>
                      </section>
                    </div>
                  </ScrollArea>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}