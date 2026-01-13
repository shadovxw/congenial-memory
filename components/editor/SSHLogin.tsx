"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSocket } from "@/hooks/useSocket";
import { ShieldCheck } from "lucide-react"; // Corrected icon

export default function SSHLogin() {
  const { socketRef } = useSocket();
  const [auth, setAuth] = useState({ host: "", user: "pi", pass: "" });

  const handleConnect = () => {
    // This now works because socketRef is returned by the hook
    socketRef.current?.emit("ssh_connect" as any, auth);
  };

  return (
    <Card className="bg-zinc-950 border-zinc-800 h-full flex flex-col justify-center">
      <CardHeader>
        <CardTitle className="text-sm font-mono flex items-center gap-2">
          <ShieldCheck className="text-blue-500" size={16} /> 
          AUTHENTICATE REMOTE ACCESS
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-2">
          Encrypted Tunnel Required
        </p>
        <Input 
          placeholder="RPi IP (e.g. 192.168.1.31)" 
          className="bg-zinc-900 border-zinc-800 font-mono text-xs"
          value={auth.host}
          onChange={(e) => setAuth({...auth, host: e.target.value})}
        />
        <Input 
          placeholder="Username (default: pi)" 
          className="bg-zinc-900 border-zinc-800 font-mono text-xs"
          value={auth.user}
          onChange={(e) => setAuth({...auth, user: e.target.value})}
        />
        <Input 
          type="password" 
          placeholder="Password" 
          className="bg-zinc-900 border-zinc-800 font-mono text-xs"
          value={auth.pass}
          onChange={(e) => setAuth({...auth, pass: e.target.value})}
        />
        <Button onClick={handleConnect} className="w-full bg-blue-600 hover:bg-blue-500 font-bold uppercase tracking-tighter">
          Establish Tunnel
        </Button>
      </CardContent>
    </Card>
  );
}