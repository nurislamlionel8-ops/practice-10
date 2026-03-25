import { useState } from "react";

function ChangeColor() {
  const [color, setColor] = useState("black");

  const changeColor = () => {
    setColor(color === "black" ? "red" : "black");
  };

  return (
    <div>
      <p style={{ color: color }}>
        Это текст
      </p>

      <button onClick={changeColor}>
        Сменить цвет
      </button>
    </div>
  );
}

export default ChangeColor;
