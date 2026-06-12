import React, { useState, useEffect, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import "../styles/components.css";

// Mock Data for a chat conversation
const INITIAL_MESSAGES = [];

const ChatPage = () => {
  const { chatId } = useParams(); // E.g., REQ-1029
  const navigate = useNavigate();
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      sender: "customer",
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setInputText("");

    // Simulate artisan typing back
    setTimeout(() => {
      const reply = {
        id: messages.length + 2,
        sender: "artisan",
        text: "Got it.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  return (
    <div className="page" style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      
      <main style={{ flex: 1, display: "flex", flexDirection: "column", maxWidth: "800px", margin: "0 auto", width: "100%", background: "var(--color-bg)" }}>
        
        {/* Chat Header */}
        <header style={{ 
          padding: "1rem", 
          borderBottom: "1px solid var(--color-border)", 
          background: "var(--color-surface)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 10
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <button 
              onClick={() => navigate(-1)} 
              style={{ background: "transparent", border: "none", color: "var(--color-gold)", cursor: "pointer", fontSize: "1.2rem" }}
            >
              ←
            </button>
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--color-gold)", display: "flex", justifyContent: "center", alignItems: "center", color: "#000", fontWeight: "bold" }}>
              DO
            </div>
            <div>
              <h2 style={{ fontSize: "1.1rem", margin: "0", color: "var(--color-text-main)" }}>David Osei</h2>
              <p style={{ margin: "0", fontSize: "0.85rem", color: "var(--color-text-dim)", display: "flex", alignItems: "center", gap: "4px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4caf50", display: "inline-block" }}></span>
                Online • {chatId || "REQ-1029"}
              </p>
            </div>
          </div>
          <button style={{ background: "transparent", border: "1px solid var(--color-border)", color: "var(--color-text-main)", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" }}>
            Call
          </button>
        </header>

        {/* Chat Window */}
        <div style={{ flex: 1, padding: "1.5rem", overflowY: "auto", display: "flex", flexDirection: "column", gap: "1rem" }}>
          
          <div style={{ textAlign: "center", marginBottom: "1rem" }}>
            <span style={{ background: "var(--color-surface)", padding: "4px 12px", borderRadius: "12px", fontSize: "0.8rem", color: "var(--color-text-dim)" }}>
              Today
            </span>
            <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "8px" }}>
              Numbers are hidden to protect privacy. Keep conversations on the platform.
            </p>
          </div>

          {messages.map((msg) => {
            const isCustomer = msg.sender === "customer";
            return (
              <div key={msg.id} style={{ 
                alignSelf: isCustomer ? "flex-end" : "flex-start",
                maxWidth: "75%",
                display: "flex",
                flexDirection: "column",
                alignItems: isCustomer ? "flex-end" : "flex-start",
                gap: "4px"
              }}>
                <div style={{
                  background: isCustomer ? "rgba(212, 175, 55, 0.15)" : "var(--color-surface)",
                  color: "var(--color-text-main)",
                  border: isCustomer ? "1px solid rgba(212, 175, 55, 0.3)" : "1px solid var(--color-border)",
                  padding: "12px 16px",
                  borderRadius: isCustomer ? "16px 16px 0 16px" : "16px 16px 16px 0",
                  fontSize: "0.95rem",
                  lineHeight: "1.4"
                }}>
                  {msg.text}
                </div>
                <span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>{msg.time}</span>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div style={{ padding: "1rem", borderTop: "1px solid var(--color-border)", background: "var(--color-surface)" }}>
          <form onSubmit={handleSendMessage} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <button type="button" style={{ 
              background: "transparent", 
              border: "none", 
              color: "var(--color-text-dim)", 
              fontSize: "1.5rem", 
              cursor: "pointer",
              padding: "0 8px"
            }} title="Send Image">
              +
            </button>
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message..." 
              style={{ 
                flex: 1, 
                padding: "12px 16px", 
                borderRadius: "24px", 
                border: "1px solid var(--color-border)", 
                background: "var(--color-bg)",
                color: "var(--color-text-main)",
                outline: "none"
              }}
            />
            <button type="submit" style={{ 
              background: inputText.trim() ? "var(--color-gold)" : "var(--color-border)", 
              color: inputText.trim() ? "#000" : "var(--color-text-dim)",
              border: "none", 
              width: "44px",
              height: "44px",
              borderRadius: "50%", 
              cursor: inputText.trim() ? "pointer" : "default",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              transition: "all 0.2s"
            }}>
              ➤
            </button>
          </form>
        </div>

      </main>
    </div>
  );
};

export default ChatPage;
