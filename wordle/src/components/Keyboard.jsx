
function Keyboard({ onKey, keyColors }) {
  const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

  return (
    <div className="keyboard">
      {rows.map((row) => (
        <div className="key-row" key={row}>
          {row.split("").map((letter) => (
            <button
              key={letter}
              className={keyColors[letter] || ""}
              onClick={() => onKey(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
      ))}

      <div className="key-row">
        <button onClick={() => onKey("ENTER")}>ENTER</button>
        <button onClick={() => onKey("BACK")}>⌫</button>
      </div>
    </div>
  );
}

export default Keyboard;
