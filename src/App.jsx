import { useState } from "react";
import "./App.css";
import { sampleData } from "./sample.jsx";

function App() {
  const [clickedButton, setClickedButton] = useState();

  const handleButtonClick = (buttonId) => {
    setClickedButton(buttonId);
  };

  const buttons = Array.from({ length: 16 }, (_, index) => ({
    id: index,
    label: sampleData[index]?.code,
  }));

  return (
    <div className="app">
      <h1>MBTIらくらく検索</h1>
      <div className="button-grid">
        {buttons.map((button) => (
          <button
            key={button.id}
            className={`grid-button ${
              clickedButton === button.id ? "clicked" : ""
            }`}
            onClick={() => handleButtonClick(button.id)}>
            {button.label}
          </button>
        ))}
      </div>
      <div className="info">
        <p>{sampleData[clickedButton]?.name}</p>
        <ul>
          {sampleData[clickedButton]?.content.map((content) => (
            <li>{content}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
