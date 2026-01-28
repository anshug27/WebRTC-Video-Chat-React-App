import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home";
import "./App.css";
import { SocketProvider } from "./providers/Socket";
import { PeerProvider } from "./providers/Peer";
import RoomPage from "./pages/Room";
function App() {
  return (
    <>
      <div className="first-react">
        <SocketProvider>
          <PeerProvider>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/room/:roomId" element={<RoomPage />} />
              <Route path="/about" element={<h1>heelo about ji</h1>} />
            </Routes>
          </PeerProvider>
        </SocketProvider>
      </div>
    </>
  );
}

export default App;
