import { useState, useRef, useEffect } from "react";
import axios from "../utils/api";
import "./ChatBox.css";

export function ChatBox() {
  const [isOpen, setIsOpen]     = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm your IndoBazar assistant 🛍️ Ask me anything like \"cheap running shoes\" or \"kitchen appliances under ₹2000\"." }
  ]);
  const [input, setInput]       = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loading, setLoading]   = useState(false);
  const bottomRef               = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const q = input.trim();
    if (!q || loading) return;

    setMessages(m => [...m, { from: "user", text: q }]);
    setInput("");
    setLoading(true);

    try {
      const params = { question: q };
      if (maxPrice) params.max_price = Math.floor(Number(maxPrice));
      const { data } = await axios.get("/api/chat", { params });

      let botText = data.answer || "Here are some options:";
      if (data.products?.length) {
        botText += "\n\n" + data.products
          .map(p => `• ${p.name} — ₹${Math.round(p.price)}`)
          .join("\n");
      }
      setMessages(m => [...m, { from: "bot", text: botText }]);
    } catch {
      setMessages(m => [...m, { from: "bot", text: "Sorry, chat is unavailable right now. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div className="chatbox-root">
      {isOpen && (
        <div className="chatbox-window">
          <div className="chatbox-header">
            <span>🛍️ IndoBazar Assistant</span>
            <button className="chatbox-close" onClick={() => setIsOpen(false)} aria-label="Close">✕</button>
          </div>

          <div className="chatbox-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chatbox-msg chatbox-msg-${m.from}`}>
                <span className="chatbox-bubble">{m.text}</span>
              </div>
            ))}
            {loading && (
              <div className="chatbox-msg chatbox-msg-bot">
                <span className="chatbox-bubble chatbox-typing">Thinking…</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="chatbox-footer">
            <input
              className="chatbox-price"
              type="number"
              placeholder="Max ₹ (optional)"
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
            />
            <div className="chatbox-input-row">
              <input
                className="chatbox-input"
                placeholder="Ask me anything…"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                disabled={loading}
                autoFocus
              />
              <button className="chatbox-send button-primary" onClick={send} disabled={loading || !input.trim()}>
                ➤
              </button>
            </div>
          </div>
        </div>
      )}

      <button className="chatbox-fab button-primary" onClick={() => setIsOpen(o => !o)} aria-label="Chat">
        {isOpen ? "✕" : "💬"}
      </button>
    </div>
  );
}
