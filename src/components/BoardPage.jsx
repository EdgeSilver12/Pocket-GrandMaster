// src/components/BoardPage.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";

export default function BoardPage() {
  const game = useMemo(() => new Chess(), []);
  const [fen, setFen] = useState(game.fen());
  const [moves, setMoves] = useState([]);
  const boardAreaRef = useRef(null);
  const [boardSize, setBoardSize] = useState(480);

  // Make board responsive to available space in the center column
  useEffect(() => {
    function updateSize() {
      if (!boardAreaRef.current) return;
      const rect = boardAreaRef.current.getBoundingClientRect();
      const padding = 32;
      const availableWidth = rect.width - padding;
      const availableHeight = rect.height - padding;
      // Limit the board so it never overflows; cap max size for big screens
      const size = Math.min(availableWidth, availableHeight, 720);
      setBoardSize(size > 0 ? size : 320);
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  function onDrop(sourceSquare, targetSquare) {
    const move = game.move({
      from: sourceSquare,
      to: targetSquare,
      promotion: "q",
    });

    if (!move) {
      // illegal move → snap back
      return false;
    }

    setFen(game.fen());
    setMoves((prev) => [...prev, move.san]);
    return true;
  }

  function handleReset() {
    game.reset();
    setFen(game.fen());
    setMoves([]);
  }

  function handleCopyFen() {
    navigator.clipboard.writeText(fen).catch(() => {});
  }

  return (
    <div ref={boardAreaRef} className="pgm-board-area">
      <div className="pgm-board-wrapper">
        <div className="pgm-board-title">
          <h1>Main Board</h1>
          <p>Play around, test ideas, and prepare for your GrandMaster roadmap.</p>
        </div>

        <div className="pgm-board-box">
          <Chessboard
            position={fen}
            onPieceDrop={onDrop}
            boardWidth={boardSize}
            animationDuration={150}
            id="pgm-board"
          />
        </div>

        <div className="pgm-board-actions">
          <button className="pgm-btn" onClick={handleReset}>
            Reset
          </button>
          <button className="pgm-btn" onClick={handleCopyFen}>
            Copy FEN
          </button>
        </div>

        <div className="pgm-move-history">
          <h2>Moves</h2>
          {moves.length === 0 ? (
            <p className="pgm-muted">No moves yet. Start a game!</p>
          ) : (
            <ol>
              {moves.map((san, idx) => (
                <li key={idx}>{san}</li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
