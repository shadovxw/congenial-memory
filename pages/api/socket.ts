import { Server as NetServer } from "http";
import { NextApiRequest } from "next";
import { Server as ServerIO } from "socket.io";
import { Client } from "ssh2";

export const config = {
  api: { bodyParser: false },
};

const ioHandler = (req: NextApiRequest, res: any) => {
  if (!res.socket.server.io) {
    const httpServer: NetServer = res.socket.server;
    const io = new ServerIO(httpServer, {
      path: "/api/socket",
      addTrailingSlash: false,
    });

    io.on("connection", (socket) => {
      // --- SSH BRIDGE LOGIC ---
      socket.on("ssh_connect", (auth) => {
        const conn = new Client();

        conn.on("ready", () => {
          // This string MUST match what CompilerPage looks for
          socket.emit("ssh_output", "\r\n*** CONNECTION ESTABLISHED ***\r\n");

          conn.shell((err, stream) => {
            if (err) return socket.emit("ssh_output", "\r\nSSH SHELL ERROR: " + err.message);

            // Forward Pi -> Browser
            stream.on("data", (data: Buffer) => {
              socket.emit("ssh_output", data.toString());
            });

            // Forward Browser -> Pi
            socket.on("ssh_input", (input: string) => {
              stream.write(input);
            });

            stream.on("close", () => {
              conn.end();
              socket.emit("ssh_output", "\r\n*** DISCONNECTED ***\r\n");
            });
          });
        }).on("error", (err) => {
          socket.emit("ssh_output", "\r\n*** AUTH FAILED: " + err.message + " ***\r\n");
        }).connect({
          host: auth.host,
          port: 22,
          username: auth.user,
          password: auth.pass,
        });
      });
    });

    res.socket.server.io = io;
  }
  res.end();
};

export default ioHandler;