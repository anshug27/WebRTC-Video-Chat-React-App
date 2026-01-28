import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home";
import "./App.css";
import { SocketProvider } from "./providers/Socket";
function App() {
  return (
    <>
      <div className="first-react">
        <SocketProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/room/:roomId" element={<h1>I am in room</h1>} />
            <Route path="/about" element={<h1>heelo about ji</h1>} />
          </Routes>
        </SocketProvider>
      </div>
    </>
  );
}

export default App;
