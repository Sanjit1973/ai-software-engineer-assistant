import { useState } from "react";
import Layout from "../components/layout/Layout";
import { chatWithAI } from "../services/aiService";

export default function GitHubAnalyzer() {
  const [url, setUrl] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeRepo = async () => {
    if (!url.trim()) return;

    setLoading(true);

    try {
      const prompt = `
Analyze this GitHub repository:

${url}

Return:

1. Project Summary
2. Tech Stack
3. Folder Structure
4. Best Features
5. Weaknesses
6. Resume Score /10
7. Interview Questions
`;

      const reply = await chatWithAI(prompt);

      setAnalysis(reply);
    } catch {
      setAnalysis("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <Layout>
      <div className="mb-8">

  <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
    GitHub Repository Analyzer
  </h1>

  <p className="text-slate-400 mt-3 text-lg">
    Analyze any GitHub repository using AI and get a complete project review.
  </p>

</div>

      <div className="bg-slate-900 rounded-3xl border border-slate-700 p-8 shadow-xl">

  <input
    value={url}
    onChange={(e) => setUrl(e.target.value)}
    placeholder="https://github.com/username/repository"
    className="w-full bg-slate-800 border border-slate-600 rounded-2xl p-5 outline-none focus:border-cyan-500"
  />

  <button
    onClick={analyzeRepo}
    className="mt-6 w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:scale-[1.02] transition-all duration-300 py-4 rounded-2xl text-lg font-semibold"
  >
    {loading ? "Analyzing Repository..." : "🚀 Analyze Repository"}
  </button>
  <div className="mt-6">

  <p className="text-slate-400 mb-3">
    Try these examples
  </p>

  <div className="flex flex-wrap gap-3">

    <button
      onClick={() => setUrl("https://github.com/facebook/react")}
      className="bg-slate-800 hover:bg-cyan-600 px-4 py-2 rounded-xl transition"
    >
      React
    </button>

    <button
      onClick={() => setUrl("https://github.com/vercel/next.js")}
      className="bg-slate-800 hover:bg-cyan-600 px-4 py-2 rounded-xl transition"
    >
      Next.js
    </button>

    <button
      onClick={() => setUrl("https://github.com/nodejs/node")}
      className="bg-slate-800 hover:bg-cyan-600 px-4 py-2 rounded-xl transition"
    >
      Node.js
    </button>

  </div>

</div>

</div>

{/* Loading */}

{loading && (

  <div className="mt-10 bg-slate-900 rounded-3xl p-10">

    <div className="animate-pulse">

      <div className="h-8 w-60 bg-slate-700 rounded"></div>

      <div className="h-4 w-full bg-slate-700 rounded mt-6"></div>

      <div className="h-4 w-5/6 bg-slate-700 rounded mt-3"></div>

      <div className="h-4 w-4/6 bg-slate-700 rounded mt-3"></div>

    </div>

  </div>

)}

{analysis && (

<div className="mt-10 bg-slate-900 rounded-3xl border border-slate-700 p-8 shadow-2xl">

  <h2 className="text-3xl font-bold text-cyan-400 mb-6">
    🐙 AI Repository Report
  </h2>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

    <div className="bg-green-600 rounded-2xl p-4 text-center">
      Resume Ready ✅
    </div>

    <div className="bg-blue-600 rounded-2xl p-4 text-center">
      Good Structure 📂
    </div>

    <div className="bg-purple-600 rounded-2xl p-4 text-center">
      Modern Stack 🚀
    </div>

    <div className="bg-red-600 rounded-2xl p-4 text-center">
      AI Suggestions 💡
    </div>

  </div>

  <div className="whitespace-pre-wrap leading-8 text-slate-200">
    {analysis}
  </div>

</div>

)}
    </Layout>
  );
}