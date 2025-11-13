// src/components/BoardOnly.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import "../index.css";

export default function BoardOnly() {
  const game = useMemo(() => new Chess(), []);
  const [fen, setFen] = useState(game.fen());
  const [boardSize, setBoardSize] = useState(400);
  const containerRef = useRef(null);

  // Responsive board size based on viewport
  useEffect(() => {
    function updateSize() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Reserve some space for header and padding
      const headerHeight = 64;
      const padding = 32;

      const maxWidth = vw - padding * 2;
      const maxHeight = vh - headerHeight - padding * 2;

      const size = Math.max(260, Math.min(maxWidth, maxHeight));
      setBoardSize(size);
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  function onDrop(from, to) {
    const move = game.move({ from, to, promotion: "q" });
    if (!move) return false; // illegal -> snap back
    setFen(game.fen());
    return true;
  }

  function reset() {
    game.reset();
    setFen(game.fen());
  }

  return (
    <div className="app-root">
      <header className="top-bar">
        <div className="top-bar-logo">♟ Pocket GrandMaster</div>
      </header>

      <main ref={containerRef} className="main-area">
        <div className="board-shell">
          <div
            className="board-wrapper"
            style={{ width: boardSize, height: boardSize }}
          >
            <Chessboard
              position={fen}
              onPieceDrop={onDrop}
              boardWidth={boardSize}
              animationDuration={150}
              customBoardStyle={{
                borderRadius: "16px",
                boxShadow: "0 18px 40px rgba(0,0,0,0.55)",
              }}
              customDarkSquareStyle={{ backgroundColor: "#769656" }} // chess.com style
              customLightSquareStyle={{ backgroundColor: "#EEEED2" }} // chess.com style
            />
          </div>

          <div className="controls-row">
            <button className="pgm-btn" onClick={reset}>
              Reset
            </button>
            <button
              className="pgm-btn pgm-btn-secondary"
              onClick={() => navigator.clipboard.writeText(fen)}
            >
              Copy FEN
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
