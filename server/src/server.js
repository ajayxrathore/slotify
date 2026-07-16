import dotenv from "dotenv";
dotenv.config();

import http from "http";

import { Server } from "socket.io";

import app from "./app.js";

import connectDB from "./config/db.js";

import { initializeSocket } from "./socket/socket.js";

connectDB();

const PORT =
  process.env.PORT || 5000;

const server =
  http.createServer(app);

const io = new Server(server, {
  cors: {
    origin:
      "http://localhost:5173",
    methods: [
      "GET",
      "POST",
      "PUT",
      "DELETE",
    ],
  },
});

initializeSocket(io);

server.listen(PORT, () => {
  console.log(
    `Server running on ${PORT}`
  );
});
