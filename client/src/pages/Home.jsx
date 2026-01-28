import React, { useEffect, useState } from "react";
import { useSocket } from "../providers/Socket";
import { useNavigate } from "react-router-dom";
import { useCallback } from "react";

const HomePage = () => {
  const { socket } = useSocket();
  // socket.emit("join-room", { roomId: "1", emailId: "any@gmail.com" });

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [roomId, setRoomId] = useState("");

  const handleJoinRoom = () => {
    socket.emit("join-room", { emailId: email, roomId });
    setEmail("");
    setRoomId("");
  };

  const handleRoomJoined = useCallback(
    ({ roomId }) => {
      console.log("Room joined successfully with ", roomId);
      navigate(`/room/${roomId}`);
    },
    [navigate],
  );

  useEffect(() => {
    socket.on("joined-room", handleRoomJoined);
    return () => {
      socket.off("joined-room", handleRoomJoined);
    };
  }, [handleRoomJoined, socket]);

  return (
    <>
      <div className="homepage-container">
        <div className="homepage-inputs">
          <input
            type="email"
            placeholder="Enter your email"
            name="Email"
            id="email-id"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter your room code"
            name="Room code"
            id="room-id"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          />
          <button onClick={handleJoinRoom}>Enter Room</button>
        </div>
      </div>
    </>
  );
};
export default HomePage;
