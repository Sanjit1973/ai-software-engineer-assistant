import { useState } from "react";
import Layout from "../components/layout/Layout";
import { chatWithAI } from "../services/aiService";

export default function BugFixer() {
  const [bug, setBug] = useState("");
  const [solution, setSolution] = useState("");
  const [loading, setLoading] = useState(false);

  const fixBug = async () => {
    if (!bug.trim()) return;

    setLoading(true);

    const prompt = `
You are an Expert Software Engineer.

Fix the following error.

Explain:
1. Why this error happens
2. Solution
3. Correct Code

Error:

${bug}
`;

    try {
      const reply = await chatWithAI(prompt);
      setSolution(reply);
    } catch {
      setSolution("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <Layout>

      <h1 className="text-3xl font-bold mb-6">
        🐞 AI Bug Fixer
      </h1>

      <textarea
        rows={12}
        value={bug}
        onChange={(e) => setBug(e.target.value)}
        placeholder="Paste Error Here..."
        className="w-full bg-slate-900 rounded-xl p-5 border border-slate-700"
      />

      <button
        onClick={fixBug}
        className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-xl mt-5"
      >
        {loading ? "Fixing..." : "Fix Bug"}
      </button>

      {solution && (
        <div className="mt-8 bg-slate-900 rounded-xl p-6 whitespace-pre-wrap">
          {solution}
        </div>
      )}

    </Layout>
  );
}