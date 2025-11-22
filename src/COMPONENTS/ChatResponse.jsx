// ChatResponse.jsx
const ChatResponse = ({ chatHistory }) => {
  return (
    <div className="container my-4">
      {chatHistory.map((msg, index) => (
        <div
          key={index}
          className={`card mb-3 ${
            msg.role === "user" ? "bg-light" : "bg-info text-white"
          }`}
        >
          <div className="card-body">
            <h6>{msg.role === "user" ? "You" : "Gemini"}</h6>
            <p>{msg.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatResponse;
