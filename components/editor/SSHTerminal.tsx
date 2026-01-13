"use client";

import React, { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import { WebLinksAddon } from 'xterm-addon-web-links';
import 'xterm/css/xterm.css';
import { useSocket } from '@/hooks/useSocket';

export default function SSHTerminal() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<Terminal | null>(null);
  // We'll use this to send/receive data
  const { isConnected } = useSocket(); 

  useEffect(() => {
    if (!terminalRef.current) return;

    // 1. Initialize Terminal with high-tech "WaveDrive" theme
    const term = new Terminal({
      cursorBlink: true,
      cursorStyle: 'underline',
      theme: {
        background: '#09090b', // zinc-950
        foreground: '#e4e4e7', // zinc-200
        cursor: '#3b82f6',     // blue-500
        selectionBackground: 'rgba(59, 130, 246, 0.3)',
        black: '#09090b',
        blue: '#3b82f6',
        cyan: '#06b6d4',
        green: '#10b981',
        magenta: '#d946ef',
        red: '#ef4444',
        white: '#ffffff',
        yellow: '#f59e0b',
      },
      fontFamily: 'JetBrains Mono, Menlo, Monaco, monospace',
      fontSize: 13,
      letterSpacing: 0.5,
      lineHeight: 1.2,
    });

    // 2. Load Addons
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.loadAddon(new WebLinksAddon());

    term.open(terminalRef.current);
    
    // 3. Initial Resize
    // Use a small delay to ensure the parent container has rendered
    setTimeout(() => fitAddon.fit(), 100);

    // 4. Handle Resize Events
    const handleResize = () => fitAddon.fit();
    window.addEventListener('resize', handleResize);

    // 5. Welcome Message
    term.writeln('\x1b[34m[SYSTEM]\x1b[0m Initializing SSH Tunnel...');
    term.writeln('\x1b[32m[READY]\x1b[0m Connection established to \x1b[33mpi@wavedrive\x1b[0m');
    term.write('\r\npi@wavedrive:~$ ');

    // 6. IO Logic
    // term.onData handles both typing and paste events
    term.onData((data) => {
      // socket.emit('ssh_input', data);
      
      // For now, let's just echo back so you can see it working locally
      if (data === '\r') {
        term.write('\r\npi@wavedrive:~$ ');
      } else {
        term.write(data);
      }
    });

    xtermRef.current = term;

    return () => {
      window.removeEventListener('resize', handleResize);
      term.dispose();
    };
  }, []);

  return (
    <div className="flex flex-col h-full bg-zinc-950 rounded-lg border border-zinc-800 overflow-hidden shadow-2xl">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900/50 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
          </div>
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            bash — 80x24
          </span>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-mono text-blue-500 animate-pulse">● SSH ACTIVE</span>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="flex-1 p-2 overflow-hidden">
        <div ref={terminalRef} className="h-full w-full" />
      </div>
    </div>
  );
}