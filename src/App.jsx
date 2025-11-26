// src/App.jsx
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import BoardPage from "./components/BoardPage";
import OpeningsPage from "./pages/OpeningsPage";
import TacticsPage from "./pages/TacticsPage";
import RoadmapPage from "./pages/RoadmapPage";
import EnginePage from "./pages/EnginePage";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="pgm-shell">
        {/* LEFT SIDEBAR */}
        <aside className="pgm-sidebar">
          <div className="pgm-logo">Pocket GrandMaster</div>
          <nav className="pgm-menu">
            <NavLink to="/" end className="pgm-menu-item">
              Board
            </NavLink>
            <NavLink to="/openings" className="pgm-menu-item">
              Openings
            </NavLink>
            <NavLink to="/tactics" className="pgm-menu-item">
              Tactics
            </NavLink>
            <NavLink to="/roadmap" className="pgm-menu-item">
              Roadmap
            </NavLink>
            <NavLink to="/engine" className="pgm-menu-item">
              Engine
            </NavLink>
          </nav>
        </aside>

        {/* CENTER MAIN AREA */}
        <main className="pgm-main">
          <Routes>
            <Route path="/" element={<BoardPage />} />
            <Route path="/openings" element={<OpeningsPage />} />
            <Route path="/tactics" element={<TacticsPage />} />
            <Route path="/roadmap" element={<RoadmapPage />} />
            <Route path="/engine" element={<EnginePage />} />
          </Routes>
        </main>

        {/* RIGHT PANEL (placeholder for now) */}
        <aside className="pgm-right">
          <h2>Analysis & Info</h2>
          <p>
            This panel will show engine analysis, move history, and contextual
            information for each mode.
          </p>
          <p>
            For now, it’s a static placeholder so we can keep the layout stable
            while we build the core features (Board, Openings, Tactics, Roadmap,
            Engine).
          </p>
        </aside>
      </div>
    </BrowserRouter>
  );
}
