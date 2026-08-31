import { useEffect, useRef, useState } from "react";
import { Bot, X, Maximize2, ArrowUp, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  createFinovaChat,
  askFinova,
} from "../services/gemini";

function MiniAIAssistant() {
  const navigate = useNavigate();

  const chatRef = useRef(null);

  const [open, setOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi 👋 I'm Finova AI. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      chatRef.current = createFinovaChat();
    } catch (err) {
      console.error(err);
    }
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const question = input;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: question,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const answer = await askFinova(
        chatRef.current,
        question
      );

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: answer,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "Unable to connect to Finova AI.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}

      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="
            fixed
            bottom-6
            right-6
            z-50
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            bg-[#123C35]
            text-white
            shadow-2xl
            hover:scale-110
            transition
          "
        >
          <Bot size={30} />
        </button>
      )}

      {/* Chat Window */}

      {open && (
        <div
          className="
            fixed
            bottom-6
            right-6
            z-50
            flex
            h-[550px]
            w-[380px]
            flex-col
            overflow-hidden
            rounded-3xl
            border
            border-slate-200
            bg-white
            shadow-2xl
          "
        >
          {/* Header */}

          <div className="flex items-center justify-between bg-[#123C35] px-4 py-4 text-white">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <span className="font-semibold">
                Finova AI
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  navigate("/ai")
                }
              >
                <Maximize2 size={18} />
              </button>

              <button
                onClick={() =>
                  setOpen(false)
                }
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}

          <div className="flex-1 overflow-y-auto bg-slate-50 p-4">
            {messages.map(
              (msg, index) => (
                <div
                  key={index}
                  className={`mb-3 flex ${
                    msg.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                      msg.role === "user"
                        ? "bg-[#123C35] text-white"
                        : "bg-white border"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              )
            )}

            {loading && (
              <div className="text-sm text-slate-500">
                Finova AI typing...
              </div>
            )}
          </div>

          {/* Input */}

          <div className="border-t bg-white p-3">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter")
                    sendMessage();
                }}
                placeholder="Ask anything..."
                className="
                  flex-1
                  rounded-xl
                  border
                  px-3
                  py-2
                  text-sm
                  outline-none
                "
              />

              <button
                onClick={sendMessage}
                className="
                  rounded-xl
                  bg-[#123C35]
                  p-3
                  text-white
                "
              >
                <ArrowUp size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MiniAIAssistant;