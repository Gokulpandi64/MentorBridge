import React from "react";
import Draggable from "react-draggable";

export default function Drag() {
  return (
    <div className="App">
      <Draggable>
        <div
          style={{
            width: "200px",
            height: "100vh",
            background: "#6c63ff",
            color: "#fff",
            padding: "20px",
            cursor: "move",
          }}
        >
          <h3>Sidebar</h3>
          <p>Drag me around!</p>
        </div>
      </Draggable>
    </div>
  );
}
