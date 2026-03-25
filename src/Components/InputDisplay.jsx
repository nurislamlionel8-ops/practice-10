import { useState } from "react";

function InputDisplay() {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Введите текст..."
        value={text}
        onChange={handleChange}
      />

      <p>Вы ввели: {text}</p>
    </div>
  );
}

export default InputDisplay;
