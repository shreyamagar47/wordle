
import { useState, useEffect } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import "./App.css";

const words = ["APPLE", "GRAPE", "PLANT", "BREAD", "SMILE"];

function App() {
  const [solution, setSolution] = useState(
    () => words[Math.floor(Math.random() * words.length)]
  );

  const [currentGuess, setCurrentGuess] = useState("");
  const [guesses, setGuesses] = useState([]);
  const [status, setStatus] = useState("playing");

  function checkWord(guess) {
    let colors = Array(5).fill("absent");
    let remaining = solution.split("");

    for (let i = 0; i < 5; i++) {
      if (guess[i] === solution[i]) {
        colors[i] = "correct";
        remaining[i] = "";
      }
    }

    for (let i = 0; i < 5; i++) {
      if (colors[i] === "correct") continue;

      let index = remaining.indexOf(guess[i]);

      if (index !== -1) {
        colors[i] = "present";
        remaining[index] = "";
      }
    }

    return colors;
  }

  function handleKey(key) {
    if (status !== "playing") return;

    if (key === "BACK") {
      setCurrentGuess(currentGuess.slice(0, -1));
    } else if (key === "ENTER") {
      if (currentGuess.length !== 5) return;

      let colors = checkWord(currentGuess);
      let newGuesses = [...guesses, {
        word: currentGuess,
        colors: colors
      }];

      setGuesses(newGuesses);
      setCurrentGuess("");

      if (currentGuess === solution) {
        setStatus("won");
      } else if (newGuesses.length === 6) {
        setStatus("lost");
      }
    } else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess(currentGuess + key);
    }
  }

  useEffect(() => {
    function handlePress(e) {
      if (e.key === "Enter") handleKey("ENTER");
      else if (e.key === "Backspace") handleKey("BACK");
      else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKey(e.key.toUpperCase());
      }
    }

    window.addEventListener("keydown", handlePress);
    return () => window.removeEventListener("keydown", handlePress);
  }, [currentGuess, guesses, status]);

  function restartGame() {
    let newWord = words[Math.floor(Math.random() * words.length)];

    while (newWord === solution) {
      newWord = words[Math.floor(Math.random() * words.length)];
    }

    setSolution(newWord);
    setCurrentGuess("");
    setGuesses([]);
    setStatus("playing");
  }

  const keyColors = {};

  guesses.forEach((guess) => {
    guess.word.split("").forEach((letter, i) => {
      const color = guess.colors[i];
      const priority = { absent: 1, present: 2, correct: 3 };

      if (!keyColors[letter] ||
          priority[color] > priority[keyColors[letter]]) {
        keyColors[letter] = color;
      }
    });
  });

  return (
    <div className="app">
      <h1>WORDLE</h1>
      <p>Guess the hidden five-letter word!</p>

      <GameBoard
        guesses={guesses}
        currentGuess={currentGuess}
      />

      <Keyboard onKey={handleKey} keyColors={keyColors} />

      {status !== "playing" && (
        <div className="result">
          <h2>{status === "won" ? "You Won!" : "Game Over!"}</h2>
          <p>The word was {solution}</p>
          <button onClick={restartGame}>Play Again</button>
        </div>
      )}
    </div>
  );
}

export default App;
