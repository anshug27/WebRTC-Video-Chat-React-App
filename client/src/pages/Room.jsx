import React, { useState, useCallback, useEffect } from "react";
import ReactPlayer from "react-player";
import { useSocket } from "../providers/Socket";
import { usePeer } from "../providers/Peer";

const RoomPage = () => {
  const { socket } = useSocket();
  const {
    peer,
    createOffer,
    createAnswer,
    setRemoteAnswer,
    sendStream,
    remoteStream,
  } = usePeer();

  const [myStream, setMyStream] = useState(null);
  const [remoteEmailId, setRemoteEmailId] = useState();

  const handleNewUserJoined = useCallback(
    async (data) => {
      const { emailId } = data;
      console.log("new user joined room ", emailId);
      const offer = await createOffer();
      socket.emit("call-user", { emailId, offer });
      setRemoteEmailId(emailId);
    },
    [createOffer, socket],
  );

  const handleIncomingCall = useCallback(
    async (data) => {
      const { from, offer } = data;
      console.log("incoming call received from ", from);
      const ans = await createAnswer(offer);
      socket.emit("call-accepted", { emailId: from, ans });
      setRemoteEmailId(from);
    },
    [createAnswer, socket],
  );

  const handleCallAccepted = useCallback(
    async (data) => {
      const { ans } = data;
      console.log("Call Got Accepted ", ans);

      await setRemoteAnswer(ans);
    },
    [setRemoteAnswer],
  );

  const getUserMediaStream = useCallback(async () => {
    const stream = await navigator.mediaDevices.getDisplayMedia({
      audio: true,
      video: true,
    });
    setMyStream(stream);
  }, []);

  const handleNegotiation = useCallback(async () => {
    console.log("Oops Negotiation Needed!");
    const localOffer = await peer.localDescription;
    socket.emit("call-user", { emailId: remoteEmailId, offer: localOffer });
  }, []);

  useEffect(() => {
    peer.addEventListener("negotiationneeded", handleNegotiation);
    return () => {
      peer.removeEventListener("negotiationneeded", handleNegotiation);
    };
  }, [handleNegotiation]);

  useEffect(() => {
    socket.on("user-joined", handleNewUserJoined);
    socket.on("incoming-call", handleIncomingCall);
    socket.on("call-accepted", handleCallAccepted);

    // return () => {
    //   socket.off("user-joined", handleNewUserJoined);
    //   socket.off("incoming-call", handleIncomingCall);
    //   socket.off("call-accepted", handleCallAccepted);
    // };
  }, [socket, handleCallAccepted, handleIncomingCall, handleNewUserJoined]);

  useEffect(() => {
    getUserMediaStream();
  }, [getUserMediaStream]);

  return (
    <>
      <div className="room-page-container">
        <h1>Room page</h1>
        <h4>You are connected to: {remoteEmailId}</h4>
        <button onClick={() => sendStream(myStream)}>Send my Video</button>
        <ReactPlayer url={myStream} playing />
        <ReactPlayer url={remoteStream} playing />
      </div>
    </>
  );
};

export default RoomPage;
