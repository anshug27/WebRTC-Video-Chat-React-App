const express = require("express");
const bodyParser = require("body-parser");

const { Server } = require("socket.io");
const io = new Server({
  cors: true,
});
const app = express();

app.use(bodyParser.json());

const emailToSocketMap = new Map();
const socketToEmailMap = new Map();

io.on("connection", (socket) => {
  console.log("new connection");

  socket.on("join-room", (data) => {
    const { roomId, emailId } = data;
    console.log("User", emailId, " joined Room ", roomId);

    emailToSocketMap.set(emailId, socket.id);
    socketToEmailMap.set(socket.id, emailId);
    socket.join(roomId);
    socket.emit("joined-room", { roomId });
    socket.broadcast.to(roomId).emit("user-joined", { emailId });
  });

  socket.on("call-user", (data) => {
    const { emailId, offer } = data;
    const fromEmail = socketToEmailMap.get(socket.id);
    const targetSocketId = emailToSocketMap.get(emailId);
    socket.to(targetSocketId).emit("incoming-call", { from: fromEmail, offer });
  });

  socket.on("call-accepted", (data) => {
    const { emailId, ans } = data;
    const targetSocketId = emailToSocketMap.get(emailId);
    socket.to(targetSocketId).emit("call-accepted", { ans });
  });
});

app.listen(8000, () => console.log("Http server running on port 8000"));
io.listen(8001);
