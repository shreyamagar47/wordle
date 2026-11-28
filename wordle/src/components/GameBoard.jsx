
import Tile from "./Tile";

function GameBoard({ guesses, currentGuess }) {
  return (
    <div className="board">
      {Array.from({ length: 6 }).map((_, i) => (
        <div className="row" key={i}>
          {Array.from({ length: 5 }).map((_, j) => (
            <Tile
              key={j}
              letter={(guesses[i]?.word || (i === guesses.length ? currentGuess : ""))[j] || ""}
              color={guesses[i]?.colors[j] || ""}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default GameBoard;