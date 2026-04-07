import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Rooms from "./pages/Rooms";
import Faculty from "./pages/Faculty";
import Events from "./pages/Events";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div>
      {/* NAVBAR */}
      <nav
        style={{
          backgroundColor: "#111",
          color: "white",
          padding: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Campus Room Manager</h2>

        <div>
          <button
            style={{ margin: "5px", padding: "8px" }}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>

          <button
            style={{ margin: "5px", padding: "8px" }}
            onClick={() => setPage("rooms")}
          >
            Rooms
          </button>

          <button
            style={{ margin: "5px", padding: "8px" }}
            onClick={() => setPage("faculty")}
          >
            Faculty
          </button>

          <button
            style={{ margin: "5px", padding: "8px" }}
            onClick={() => setPage("events")}
          >
            Events
          </button>

          <button
            style={{ margin: "5px", padding: "8px" }}
            onClick={() => setPage("3d")}
          >
            3D View
          </button>

          <button
            style={{ margin: "5px", padding: "8px" }}
            onClick={() => setPage("about")}
          >
            About
          </button>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <div style={{ padding: "20px" }}>
        {page === "dashboard" && <Dashboard />}
        {page === "rooms" && <Rooms />}
        {page === "faculty" && <Faculty />}

        {page === "events" && <Events />}
        {page === "3d" && <h2>3D View Coming Soon</h2>}
        {page === "about" && <h2>About Us Coming Soon</h2>}
      </div>
    </div>
  );
}

export default App;