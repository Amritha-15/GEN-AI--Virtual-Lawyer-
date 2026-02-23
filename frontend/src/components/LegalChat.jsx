import React, { useState } from "react";
import axios from "axios";

const LegalChat = ({ userId }) => {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const sendMessage = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/lawyer/chat", {
        user_id: userId,
        message: message
      });

      let result = res.data.response?.result;

// If result is a string that looks like JSON → parse it
try {
  result = JSON.parse(result);
} catch (e) {
  // Not JSON, keep it as plain text
}

      if (result) {
        // If result is an object (JSON format)
        if (typeof result === "object") {
          const formatted = `
Identified Risks:
• ${result.identified_risks?.join("\n• ")}

Explanation:
${result.explanation}

Mitigation Suggestions:
• ${result.mitigation_suggestions?.join("\n• ")}
          `;
          setResponse(formatted);
        } else {
          // If already plain text
          setResponse(result);
        }
      } else if (res.data.response?.error) {
        setResponse("❌ " + res.data.response.error);
      } else {
        setResponse("No response from AI");
      }

    } catch (err) {
      setResponse("❌ Server error");
    }
  };

  return (
    <div style={styles.container}>
      <input
        style={styles.input}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask a legal question..."
      />

      <button style={styles.button} onClick={sendMessage}>
        Send
      </button>

      {response && (
        <div style={styles.responseBox}>
          <pre style={{ whiteSpace: "pre-wrap" }}>{response}</pre>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
    marginTop: "20px"
  },
  input: {
    width: "70%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none"
  },
  button: {
    padding: "8px 20px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(90deg, #ff512f, #dd2476)",
    color: "white",
    fontWeight: "600"
  },
  responseBox: {
    marginTop: "20px",
    width: "70%",
    padding: "20px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
    textAlign: "left"
  }
};

export default LegalChat;