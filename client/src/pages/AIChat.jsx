import toast from "react-hot-toast";
import { Send, Download } from "lucide-react";
import { useState, useEffect, useRef } from "react";

import Layout from "../components/layout/Layout";
import { chatWithAI } from "../services/aiService";


import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import CodeBlock from "./components/ui/CodeBlock";

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [chatTitle, setChatTitle] = useState("New Chat");
  const [displayText, setDisplayText] = useState("");

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);
  const exportChat = () => {
  const text = messages
    .map(
      (msg) =>
        `${msg.role.toUpperCase()}:\n${msg.text}\n`
    )
    .join("\n");

  const blob = new Blob([text], {
    type: "text/plain",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "AI_Chat.txt";

  a.click();

  URL.revokeObjectURL(url);
};

  const copyMessage = (text) => {
  navigator.clipboard.writeText(text);
  toast.success("Copied to Clipboard");
};
  useEffect(() => {
  const chats =
    JSON.parse(localStorage.getItem("allChats")) || [];

  if (messages.length > 0) {
    chats[0] = {
      title: messages[0].text.slice(0, 30),
      messages,
    };

    localStorage.setItem(
      "allChats",
      JSON.stringify(chats)
    );
  }
}, [messages]);

useEffect(() => {
  const chats =
    JSON.parse(localStorage.getItem("allChats")) || [];

  if (chats.length > 0) {
    setMessages(chats[0].messages);
  }
}, []);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      role: "user",
      text: message,
    };

    setMessages((prev) => {
  const updated = [...prev, userMessage];
  setHistory(updated);
  return updated;
});
    setLoading(true);

    try {
      const reply = await chatWithAI(message);

     setMessages((prev) => {
  const updated = [
    ...prev,
    {
      role: "assistant",
      text: reply,
    },
  ];

  setHistory(updated);
  return updated;
});
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ Something went wrong while contacting AI.",
        },
      ]);
    }

    setLoading(false);
    setMessage("");
  };

  return (
    <Layout>
      <div className="flex flex-col h-[82vh] bg-slate-900 rounded-xl border border-slate-700">
      {/* Header */}

<div className="p-6 border-b border-slate-700 bg-slate-950/50 backdrop-blur">

  <div className="flex justify-between items-center">

    <div>

     <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
  AI Software Engineer
</h1>

<p className="text-slate-400 mt-2">
  Your Personal AI Coding Assistant • Resume • GitHub • Code Review
</p>

    </div>

    <div className="flex gap-3">

      <button
        onClick={() => setMessages([])}
        className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600"
      >
        Clear
      </button>

      <button
        onClick={exportChat}
        className="bg-cyan-600 hover:bg-cyan-700 px-5 py-2 rounded-xl flex items-center gap-2"
      >
        <Download size={18}/>
        Export
      </button>

    </div>

  </div>

</div>
        

        {/* Chat */}

        <div className="flex-1 overflow-y-auto p-6 space-y-5">

          {messages.length === 0 && (
  <div className="flex flex-col items-center justify-center h-full text-center">

    <div className="text-7xl mb-6">🤖</div>

    <h1 className="text-5xl font-bold mb-3">
      AI Software Engineer
    </h1>

    <p className="text-slate-400 max-w-xl">
      Ask coding questions, review code, debug errors,
      generate SQL, analyze resumes and prepare for interviews.
    </p>

    <div className="grid grid-cols-2 gap-4 mt-10 w-full max-w-3xl">

      {[
        "Review my React code",
        "Fix this Java error",
        "Generate SQL Query",
        "Analyze my Resume",
        "Explain Binary Search",
        "Write Python Program",
      ].map((prompt) => (

        <button
          key={prompt}
          onClick={() => setMessage(prompt)}
          className="bg-slate-800 hover:bg-slate-700 rounded-xl p-4 text-left transition"
        >
          {prompt}
        </button>

      ))}

    </div>

  </div>
)}

          {messages.map((msg, index) => (

  <div
    key={index}
    className={`flex gap-3 mb-5 ${
      msg.role === "user"
        ? "justify-end"
        : "justify-start"
    }`}
  >

    {/* AI Avatar */}

    {msg.role === "assistant" && (
      <div className="w-11 h-11 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-xl shadow-lg">
  🤖
</div>
    )}

    {/* Message */}

<div
  className={`relative rounded-2xl px-6 py-5 max-w-[75%] shadow-xl border ${
    msg.role === "user"
      ? "bg-gradient-to-r from-cyan-600 to-blue-600 border-cyan-500"
      : "bg-slate-800 border-slate-700"
  } hover:scale-[1.01] transition-all duration-300`}
>
    <ReactMarkdown
  components={{
    code({ inline, className, children }) {
      const match = /language-(\w+)/.exec(className || "");

      return !inline && match ? (
  <CodeBlock
    language={match[1]}
    code={String(children).replace(/\n$/, "")}
  />
) : (
  <code className="bg-slate-700 px-1 rounded">
    {children}
  </code>
);
    },
  }}
>
  {msg.text}
</ReactMarkdown>

  {msg.role === "assistant" && (
  <div className="flex justify-end mt-4">
    <button
      onClick={() => copyMessage(msg.text)}
      className="text-xs bg-slate-700 hover:bg-cyan-600 px-3 py-1 rounded-lg transition"
    >
      📋 Copy
    </button>
  </div>
)}
    </div>

    {/* User Avatar */}

    {msg.role === "user" && (
      <img
  src={
    JSON.parse(localStorage.getItem("user"))?.photo ||
    "https://ui-avatars.com/api/?name=User"
  }
  alt="user"
  className="w-11 h-11 rounded-full border-2 border-cyan-500 object-cover shadow-lg"
/>
    )}

  </div>

))}

          

          {loading && (

            <div className="bg-slate-800 rounded-xl p-5 w-fit">

              <div className="flex gap-2">

                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>

                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-150"></div>

                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-300"></div>

              </div>

            </div>

          )}

          <div ref={bottomRef}></div>

        </div>

        {/* Input */}

        <div className="border-t border-slate-700 p-5 flex gap-3">

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
            placeholder="Ask anything..."
            className="flex-1 bg-slate-800/80 backdrop-blur border border-slate-600 focus:border-cyan-500 rounded-2xl px-6 py-4 outline-none shadow-lg"
          />

          <button
            onClick={sendMessage}
            disabled={loading}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:scale-105 transition-all duration-300 rounded-2xl px-7 shadow-lg"
          >

            <Send />

          </button>

        </div>

      </div>
    </Layout>
  );
}