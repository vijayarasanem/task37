import { useState } from "react";

function LiveText() {
  const [text, setText] = useState("");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          width: "400px",
          backgroundColor: "#fff",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#5a4fcf",
            marginBottom: "20px",
            fontSize: "32px",
          }}
        >
          Live Text Preview
        </h1>

        <input
          type="text"
          placeholder="Type something..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            border: "2px solid #667eea",
            borderRadius: "10px",
            fontSize: "16px",
            outline: "none",
            boxSizing: "border-box",
          }}
        />

        <div
          style={{
            marginTop: "25px",
            backgroundColor: "#f4f6ff",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h2
            style={{
              color: "#333",
              marginBottom: "10px",
            }}
          >
            Preview
          </h2>

          <p
            style={{
              fontSize: "18px",
              color: "#555",
              wordWrap: "break-word",
            }}
          >
            {text || "Start typing to see your text here..."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default LiveText;