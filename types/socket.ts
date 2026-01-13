// types/socket.ts

export interface ServerToClientEvents {
  ip_registered: (data: { message: string }) => void;
  webcam_result: (data: { frame: string; command: string }) => void;
  rpi_result: (data: { rpi_frame: string; source_ip: string }) => void;
  transmission_status: (data: { status: 'started' | 'stopped' }) => void;
  
  // ADD THESE LINES:
  ssh_output: (data: string) => void; 
  connect: () => void;
  disconnect: () => void;
}

export interface ClientToServerEvents {
  register_ip: (data: { ip: string }) => void;
  start_transmission: () => void;
  stop_transmission: () => void;
  frame: (data: { frame: string | ArrayBuffer }) => void;
  request_rpi_frame: () => void;
  
  // ADD THESE LINES:
  ssh_connect: (auth: { host: string; user: string; pass: string }) => void;
  ssh_input: (data: string) => void;
}