import { useState } from "react";

function ToggleText() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleText = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={toggleText}>
        {isVisible ? "Скрыть" : "Показать"}
      </button>

      {isVisible && <p>Это текст скрыть</p>}
    </div>
  );
}

export default ToggleText;
