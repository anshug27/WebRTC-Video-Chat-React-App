import React, { useCallback, useEffect } from "react";
import { useSocket } from "../providers/Socket";
import { usePeer } from "../providers/Peer";

const RoomPage = () => {
  const { socket } = useSocket();
  const { peer, createOffer, createAnswer, setRemoteAnswer } = usePeer();

  const handleNewUserJoined = useCallback(
    async (data) => {
      const { emailId } = data;
      console.log("new user joined room ", emailId);
      const offer = await createOffer();
      socket.emit("call-user", { emailId, offer });
    },
    [createOffer, socket],
  );

  const handleIncomingCall = useCallback(async (data) => {
    const { from, offer } = data;
    console.log("incoming call received from ", from);
    const ans = await createAnswer(offer);
    socket.emit("call-accepted", { emailId: from, ans });
  }, []);

  const handleCallAccepted = useCallback(async (data) => {
    const { ans } = data;
    console.log("Call Got Accepted ", ans);

    await setRemoteAnswer(ans);
  }, []);

  useEffect(() => {
    socket.on("user-joined", handleNewUserJoined);
    socket.on("incoming-call", handleIncomingCall);
    socket.on("call-accepted", handleCallAccepted);

    return () => {
      socket.off("user-joined", handleNewUserJoined);
      socket.off("incoming-call", handleIncomingCall);
      socket.off("call-accepted", handleCallAccepted);
    };
  }, [socket]);

  return (
    <>
      <div className="room-page-container">
        <h1>Room page</h1>
      </div>
    </>
  );
};

export default RoomPage;
