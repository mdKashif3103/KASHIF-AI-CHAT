import { useEffect, useRef, useState } from "react";
import "./App.css";
import ChatInput from "./COMPONENTS/ChatInput";
import { fetchChatResponse } from "./SERVICE/api";

function App() {
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null); // to scroll to bottom

  const handleSubmitQuestion = async (question) => {
    const newUserMessage = { role: "user", text: question };
    setChatHistory((prev) => [...prev, newUserMessage]);

    setLoading(true);
    try {
      const resp = await fetchChatResponse(question);
      const aiAnswer =
        resp?.candidates?.[0]?.content?.parts?.[0]?.text || "No response found.";
      const newAiMessage = { role: "ai", text: aiAnswer };
      setChatHistory((prev) => [...prev, newAiMessage]);
    } catch (error) {
      const errorMessage = { role: "ai", text: "❌ Mere Khayal se Backend mein Kuch problem hai....apku 'Backend' nahi samajh ayega!, Ek Kaam Karo ap Hamera Kashif Bhai se Contact karo!" };
      setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  // 🔄 Auto-scroll to bottom when new messages appear
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  return (
    <div className="app d-flex flex-column vh-100">
      <header className="bg-primary text-white text-center p-3 shadow-sm">
        <h1 className="m-0">KASHIF AI CHAT</h1>
      </header>

      {/* Chat messages area */}
      <div className="chat-container flex-grow-1 overflow-auto p-3">
        {chatHistory.map((msg, index) => (
          <div
            key={index}
            className={`card mb-3 ${
              msg.role === "user" ? "bg-light text-dark" : "bg-info text-white"
            }`}
            style={{ maxWidth: "80%", alignSelf: msg.role === "user" ? "flex-end" : "flex-start" }}
          >
            <div className="card-body">
              <h6 className="fw-bold mb-1">{msg.role === "user" ? "You" : "Kashif"}</h6>
              <p className="mb-0">{msg.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="text-center text-secondary my-3">⏳ SABAR KARO...</div>
        )}
        <div ref={chatEndRef} /> {/* for auto-scroll */}
      </div>

      {/* Fixed input bar */}
      <div className="chat-input-bar bg-white border-top p-3">
        <ChatInput onSubmit={handleSubmitQuestion} />
      </div>
    </div>
  );
}

export default App;
