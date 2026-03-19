import React from "react";

function Button() {
  const handleClick = () => {
    alert("Кнопка нажата!"); 
  };

  return (
    <button onClick={handleClick}>
      Нажми меня
    </button>
  );
}

export default Button;