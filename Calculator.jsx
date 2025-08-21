import React, { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");

  const buttons = [
    '1', '2', '3', '+',
    '4', '5', '6', '-',
    '7', '8', '9', '*',
    '/', '0', 'C', '='
  ];

  const handleClick = (btn) => {
    if (btn === "C") {
      setInput("");
    } else if (btn === "=") {
      try {
        // eslint-disable-next-line no-eval
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + btn);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Calculator</h1>
      <input
        type="text"
        value={input}
        readOnly
        style={{
          width: "200px",
          height: "40px",
          fontSize: "18px",
          marginBottom: "10px",
          textAlign: "right"
        }}
      />
      <br />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 50px)", gap: "5px", justifyContent: "center" }}>
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => handleClick(btn)}
            style={{ height: "50px", fontSize: "18px" }}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
