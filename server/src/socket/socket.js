let io = null;

export const initializeSocket = (socketServer) => {
  io = socketServer;

  io.on("connection", (socket) => {
    console.log(`Socket Connected: ${socket.id}`);

    socket.on("join-shop", (shopId) => {
      socket.join(shopId);
      io.to(shopId).emit("joined-room", `Someone joined ${shopId}`);

      console.log(`${socket.id} joined ${shopId}`);
    });

    socket.on("disconnect", () => {
      console.log(`Disconnected ${socket.id}`);
    });
  });
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized.");
  }

  return io;
};
