import { useState } from "react";
import Layout from "../components/layout/Layout";
import { chatWithAI } from "../services/aiService";

export default function CodeGenerator() {
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const generateCode = async () => {
    if (!prompt.trim()) return;

    setLoading(true);

    try {
      const reply = await chatWithAI(
        `Generate clean production-ready code with explanation.

Task:
${prompt}`
      );

      setCode(reply);
    } catch {
      setCode("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">
        AI Code Generator
      </h1>

      <textarea
        rows={5}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Example: Create a Java LinkedList implementation"
        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-5"
      />

      <button
        onClick={generateCode}
        className="bg-cyan-600 hover:bg-cyan-700 px-6 py-3 rounded-xl mt-5"
      >
        {loading ? "Generating..." : "Generate Code"}
      </button>

      {code && (
        <div className="mt-8 bg-slate-900 rounded-xl p-5 whitespace-pre-wrap">
          {code}
        </div>
      )}
    </Layout>
  );
}