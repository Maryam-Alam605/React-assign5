import React from "react";
import reactsLogo from "./assets/react.svg";

const Card = () => {
  return (
    <div
      style={{
        border: "1px solid gray",
        borderRadius: "10px",
        padding: "20px",
        width: "300px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        margin: "50px auto",
      }}
    >
      <img src={reactsLogo} />
      <h2>React</h2>
      <p>
        React is an open-source JavaScript library for building user interfaces
        (UIs)
      </p>
      <button
        style={{
          backgroundColor: "lightblue",
          padding: "10px",
          borderRadius: "15px",
          color: "black",
          border: "none",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Follow
      </button>
    </div>
  );
};

export default Card;
