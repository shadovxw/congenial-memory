"use client";

import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { ClientToServerEvents, ServerToClientEvents } from "@/types/socket";

// Use an environment variable for the URL, fallback to localhost
const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000";

export const useSocket = () => {
  // We type the ref so it knows exactly what events it can emit and listen to
  const socketRef = useRef<Socket<ServerToClientEvents, ClientToServerEvents> | null>(null);
  
  const [isConnected, setIsConnected] = useState(false);
  const [command, setCommand] = useState<string>("");
  const [rpiFrame, setRpiFrame] = useState<string | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    // Initialize the socket with transport 'websocket' for better latency
    const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io(SOCKET_URL, {
      transports: ["websocket"],
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      setIsConnected(true);
      console.log("Connected to WaveDrive Backend");
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
    });

    // 'data' is automatically typed as { message: string } here
    socket.on("ip_registered", (data) => {
      console.log(data.message);
      setIsRegistered(true);
    });

    // 'data' is automatically typed as { frame: string; command: string }
    socket.on("webcam_result", (data) => {
      setCommand(data.command);
    });

    socket.on("rpi_result", (data) => {
      setRpiFrame(data.rpi_frame);
    });

    // Cleanup on unmount
    return () => {
      socket.disconnect();
    };
  }, []);

  // Wrapper functions to emit events
  const registerIP = (ip: string) => {
    socketRef.current?.emit("register_ip", { ip });
  };

  const startTransmission = () => {
    socketRef.current?.emit("start_transmission");
  };

  const stopTransmission = () => {
    socketRef.current?.emit("stop_transmission");
  };

  const sendFrame = (frame: string | ArrayBuffer) => {
    socketRef.current?.emit("frame", { frame });
  };

  return {
    isConnected,
    isRegistered,
    command,
    rpiFrame,
    registerIP,
    startTransmission,
    stopTransmission,
    sendFrame,
    socketRef,
  };
};