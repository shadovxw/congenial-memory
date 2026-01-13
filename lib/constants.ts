// lib/constants.ts

export const LANGUAGE_VERSIONS: Record<string, string> = {
  python: "3.10.0",
};

export const CODE_SNIPPETS = {
  python: `import base64
import cv2
import socketio
import time

# WaveDrive Edge Logic
sio = socketio.Client()

@sio.event
def connect():
    print("[SYSTEM] Connected to WaveDrive Cloud")

@sio.event
def command_to_client(data):
    command = data['command']
    print(f"[CONTROL] Executing: {command}")

# Connect to the backend
sio.connect('http://localhost:5000')
sio.wait()`,
};