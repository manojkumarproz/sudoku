import { Server } from "socket.io";
import { verifyJwt } from "../utils/jwt";
import { saveProgress } from "../services/progressService";

export function initSocket(server: any) {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  const sync = io.of("/sync");

  sync.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.headers.authorization;
    if (!token) return next(); // allow guests
    try {
      const cleanToken = String(token).replace("Bearer ", "");
      const user = verifyJwt(cleanToken);
      (socket as any).user = user;
      return next();
    } catch (err) {
      return next(new Error("Unauthorized"));
    }
  });

  sync.on("connection", (socket) => {
    socket.on("joinPuzzle", ({ puzzleId }) => {
      socket.join(puzzleId);
    });

    socket.on("progressPatch", async ({ puzzleId, state, timeSpent, mistakes }) => {
      const userId = (socket as any).user?.sub;
      await saveProgress({ puzzleId, state, timeSpent, mistakes, userId });
      socket.to(puzzleId).emit("serverUpdate", { puzzleId, state, timeSpent, mistakes });
    });
  });

  return io;
}
