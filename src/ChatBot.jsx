import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, MessageCircle } from "lucide-react";

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // API Key Cohere
  const COHERE_API_KEY = "8LpC36xSIkl0228zi6WY6RGyRdkMcRsh8VSOEmq3";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("https://api.cohere.com/v1/chat", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${COHERE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "command-r-plus",
          message: currentInput,
          temperature: 0.7,
          max_tokens: 1000,
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      const botReply = {
        role: "bot",
        text: data.text || "[Gagal mendapatkan balasan dari AI]",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    } catch (err) {
      console.error("Error:", err);
      const errorMessage = {
        role: "bot",
        text: "Maaf, terjadi kesalahan saat menghubungi AI. Silakan coba lagi.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      setIsTyping(false);
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Inline styles untuk memastikan CSS ter-load
  const containerStyle = {
    position: "fixed",
    inset: "0",
    background:
      "linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)",
    overflow: "hidden",
  };

  const backgroundBlobStyle = (delay = 0) => ({
    position: "absolute",
    width: "320px",
    height: "320px",
    borderRadius: "50%",
    filter: "blur(80px)",
    opacity: "0.7",
    animation: `blob 7s infinite ${delay}s`,
    mixBlendMode: "multiply",
  });

  const floatingParticleStyle = (left, top, delay) => ({
    position: "absolute",
    width: "8px",
    height: "8px",
    background: "rgba(255, 255, 255, 0.2)",
    borderRadius: "50%",
    left: `${left}%`,
    top: `${top}%`,
    animation: `float 15s ease-in-out infinite ${delay}s`,
  });

  return (
    <div style={containerStyle}>
      {/* CSS Keyframes */}
      <style>
        {`
          @keyframes blob {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.2; }
            50% { transform: translateY(-30px) rotate(180deg); opacity: 0.5; }
          }
          
          @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
            50% { box-shadow: 0 0 40px rgba(139, 92, 246, 0.5); }
          }
          
          @keyframes bounce-gentle {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          
          @keyframes slide-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          @keyframes typing-bounce {
            0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
            40% { transform: scale(1.2); opacity: 1; }
          }
          
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          
          @keyframes bounce {
            0%, 20%, 53%, 80%, 100% { transform: translateY(0); }
            40%, 43% { transform: translateY(-30px); }
            70% { transform: translateY(-15px); }
            90% { transform: translateY(-4px); }
          }
        `}
      </style>

      {/* Animated Background Elements */}
      <div style={{ position: "absolute", inset: "0", overflow: "hidden" }}>
        <div
          style={{
            ...backgroundBlobStyle(0),
            top: "-160px",
            right: "-160px",
            background: "radial-gradient(circle, #a855f7 0%, #3b82f6 100%)",
          }}
        />
        <div
          style={{
            ...backgroundBlobStyle(2),
            bottom: "-160px",
            left: "-160px",
            background: "radial-gradient(circle, #3b82f6 0%, #ec4899 100%)",
          }}
        />
        <div
          style={{
            ...backgroundBlobStyle(4),
            top: "160px",
            left: "160px",
            background: "radial-gradient(circle, #ec4899 0%, #8b5cf6 100%)",
          }}
        />
      </div>

      {/* Floating Particles */}
      <div
        style={{
          position: "absolute",
          inset: "0",
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={floatingParticleStyle(
              Math.random() * 100,
              Math.random() * 100,
              Math.random() * 10
            )}
          />
        ))}
      </div>

      {/* Main Container */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backdropFilter: "blur(10px)",
          background: "rgba(0, 0, 0, 0.1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
            padding: "24px",
            position: "sticky",
            top: 0,
            zIndex: 20,
          }}
        >
          <div
            style={{
              maxWidth: "1024px",
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div style={{ position: "relative" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                  borderRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                  animation: "pulse-glow 3s ease-in-out infinite",
                }}
              >
                <Bot size={28} color="white" />
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "-4px",
                  right: "-4px",
                  width: "20px",
                  height: "20px",
                  background: "#10b981",
                  borderRadius: "50%",
                  border: "2px solid white",
                  animation: "pulse 2s infinite",
                }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <h1
                style={{
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  margin: 0,
                }}
              >
                Faisal AI Assistant
                <div style={{ animation: "spin-slow 8s linear infinite" }}>
                  <Sparkles size={20} color="#fbbf24" />
                </div>
              </h1>
              <p
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: "14px",
                  margin: 0,
                }}
              >
                Selalu siap bantu anda
              </p>
            </div>
          </div>
        </div>

        {/* Messages Container */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "32px 24px",
          }}
        >
          <div
            style={{
              maxWidth: "1024px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {messages.length === 0 && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "400px",
                  textAlign: "center",
                  animation: "fade-in 0.5s ease-out",
                }}
              >
                <div style={{ position: "relative", marginBottom: "32px" }}>
                  <div
                    style={{
                      width: "96px",
                      height: "96px",
                      background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                      borderRadius: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                      animation: "bounce-gentle 2s ease-in-out infinite",
                    }}
                  >
                    <MessageCircle size={40} color="white" />
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                      borderRadius: "24px",
                      opacity: 0.2,
                      animation: "pulse 2s infinite",
                    }}
                  />
                </div>
                <h3
                  style={{
                    fontSize: "36px",
                    fontWeight: "bold",
                    color: "white",
                    marginBottom: "16px",
                  }}
                >
                  Selamat Datang! 👋
                </h3>
                <p
                  style={{
                    color: "rgba(255, 255, 255, 0.7)",
                    maxWidth: "400px",
                    fontSize: "18px",
                    lineHeight: "1.6",
                  }}
                >
                  Saya siap membantu Anda dengan berbagai pertanyaan dan tugas.
                  Mari mulai percakapan!
                </p>
                <div
                  style={{
                    marginTop: "32px",
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      background: "#3b82f6",
                      borderRadius: "50%",
                      animation: "bounce 1s infinite",
                    }}
                  />
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      background: "#8b5cf6",
                      borderRadius: "50%",
                      animation: "bounce 1s infinite 0.2s",
                    }}
                  />
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      background: "#ec4899",
                      borderRadius: "50%",
                      animation: "bounce 1s infinite 0.4s",
                    }}
                  />
                </div>
              </div>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  gap: "16px",
                  justifyContent:
                    msg.role === "user" ? "flex-end" : "flex-start",
                  animation: "slide-up 0.5s ease-out",
                  animationDelay: `${index * 0.1}s`,
                  animationFillMode: "both",
                }}
              >
                {msg.role === "bot" && (
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: "4px",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    <Bot size={18} color="white" />
                  </div>
                )}

                <div
                  style={{
                    maxWidth: "400px",
                    padding: "16px",
                    borderRadius: "16px",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                    transition: "all 0.3s ease",
                    background:
                      msg.role === "user"
                        ? "linear-gradient(135deg, #3b82f6, #8b5cf6)"
                        : "rgba(255, 255, 255, 0.15)",
                    backdropFilter: msg.role === "user" ? "none" : "blur(20px)",
                    border:
                      msg.role === "user"
                        ? "none"
                        : "1px solid rgba(255, 255, 255, 0.2)",
                    color: "white",
                    borderBottomLeftRadius:
                      msg.role === "user" ? "16px" : "4px",
                    borderBottomRightRadius:
                      msg.role === "user" ? "4px" : "16px",
                  }}
                >
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.5",
                      margin: 0,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {msg.text}
                  </p>
                  <p
                    style={{
                      fontSize: "12px",
                      marginTop: "8px",
                      color:
                        msg.role === "user"
                          ? "rgba(255, 255, 255, 0.8)"
                          : "rgba(255, 255, 255, 0.6)",
                      margin: "8px 0 0 0",
                    }}
                  >
                    {formatTime(msg.timestamp)}
                  </p>
                </div>

                {msg.role === "user" && (
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      background: "linear-gradient(135deg, #10b981, #3b82f6)",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: "4px",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    <User size={18} color="white" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  animation: "fade-in 0.5s ease-out",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <Bot size={18} color="white" />
                </div>
                <div
                  style={{
                    background: "rgba(255, 255, 255, 0.15)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    padding: "16px",
                    borderRadius: "16px",
                    borderBottomLeftRadius: "4px",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  }}
                >
                  <div style={{ display: "flex", gap: "4px" }}>
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        background: "rgba(255, 255, 255, 0.6)",
                        borderRadius: "50%",
                        animation: "typing-bounce 1.4s ease-in-out infinite",
                      }}
                    />
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        background: "rgba(255, 255, 255, 0.6)",
                        borderRadius: "50%",
                        animation:
                          "typing-bounce 1.4s ease-in-out infinite 0.2s",
                      }}
                    />
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        background: "rgba(255, 255, 255, 0.6)",
                        borderRadius: "50%",
                        animation:
                          "typing-bounce 1.4s ease-in-out infinite 0.4s",
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Container */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid rgba(255, 255, 255, 0.2)",
            padding: "24px",
            position: "sticky",
            bottom: 0,
          }}
        >
          <div style={{ maxWidth: "1024px", margin: "0 auto" }}>
            <div style={{ display: "flex", gap: "16px" }}>
              <div style={{ flex: 1, position: "relative" }}>
                <input
                  type="text"
                  placeholder="Ketik pesan Anda di sini..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && sendMessage(e)}
                  style={{
                    width: "100%",
                    padding: "16px 20px",
                    background: "rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    borderRadius: "16px",
                    color: "white",
                    fontSize: "16px",
                    outline: "none",
                    transition: "all 0.3s ease",
                  }}
                  disabled={isTyping}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#3b82f6";
                    e.target.style.boxShadow =
                      "0 0 0 3px rgba(59, 130, 246, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isTyping}
                style={{
                  padding: "16px 24px",
                  borderRadius: "16px",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.3s ease",
                  transform: "scale(1)",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  fontSize: "16px",
                  border: "none",
                  cursor: input.trim() && !isTyping ? "pointer" : "not-allowed",
                  background:
                    input.trim() && !isTyping
                      ? "linear-gradient(135deg, #3b82f6, #8b5cf6)"
                      : "rgba(255, 255, 255, 0.1)",
                  color:
                    input.trim() && !isTyping
                      ? "white"
                      : "rgba(255, 255, 255, 0.5)",
                }}
                onMouseEnter={(e) => {
                  if (input.trim() && !isTyping) {
                    e.target.style.transform = "scale(1.05)";
                    e.target.style.boxShadow =
                      "0 20px 25px -5px rgba(0, 0, 0, 0.2)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow =
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
                }}
              >
                <Send
                  size={18}
                  style={isTyping ? { animation: "pulse 2s infinite" } : {}}
                />
                <span
                  style={{
                    display: window.innerWidth > 640 ? "inline" : "none",
                  }}
                >
                  {isTyping ? "Mengirim..." : "Kirim"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;