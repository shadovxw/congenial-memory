"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSocket } from "@/hooks/useSocket";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, CameraOff, Circle } from "lucide-react";

export default function WebcamFeed() {
  const { isConnected, sendFrame, startTransmission, stopTransmission } = useSocket();
  const [isStreaming, setIsStreaming] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  // Fix for "NodeJS is not defined" error
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240, frameRate: 15 },
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsStreaming(true);
        startTransmission();

        // Capture and send frames as binary
        intervalRef.current = setInterval(captureFrame, 200); 
      }
    } catch (err) {
      console.error("Error accessing webcam:", err);
    }
  };

  const captureFrame = () => {
    if (!videoRef.current) return;

    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0);
      canvas.toBlob((blob) => {
        if (blob) {
          blob.arrayBuffer().then((buffer) => {
            sendFrame(buffer); 
          });
        }
      }, "image/jpeg", 0.6); 
    }
  };

  const stopVideo = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    
    setIsStreaming(false);
    stopTransmission();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <Card className="overflow-hidden border-2 shadow-xl bg-zinc-950 text-white">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Local Gesture Feed</CardTitle>
        <Circle className={`h-3 w-3 fill-current ${isConnected ? 'text-green-500' : 'text-red-500'}`} />
      </CardHeader>
      <CardContent className="p-0 flex flex-col items-center">
        <div className="relative aspect-video w-full bg-black">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover ${!isStreaming ? 'hidden' : ''}`}
          />
          {!isStreaming && (
            <div className="flex flex-col items-center justify-center h-full gap-2 text-zinc-500">
              <CameraOff size={48} />
              <p className="text-sm">Camera Offline</p>
            </div>
          )}
        </div>
        <div className="p-4 w-full">
          <Button 
            className="w-full" 
            variant={isStreaming ? "destructive" : "default"}
            onClick={isStreaming ? stopVideo : startVideo}
          >
            {isStreaming ? (
              <><CameraOff className="mr-2 h-4 w-4" /> Stop Transmission</>
            ) : (
              <><Camera className="mr-2 h-4 w-4" /> Start Transmission</>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}