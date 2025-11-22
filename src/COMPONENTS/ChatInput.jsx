import { useState } from "react";

const ChatInput = ({ onSubmit }) => {
  const [question, setQuestion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (question.trim()) {
      onSubmit(question);
      setQuestion("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex">
      <input
        type="text"
        className="form-control me-2"
        placeholder="Hey What's on Your Mind Today..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        Send
      </button>
    </form>
  );
};

export default ChatInput;
