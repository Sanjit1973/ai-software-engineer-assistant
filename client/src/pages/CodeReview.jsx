import { useState } from "react";
import Layout from "../components/layout/Layout";
import { chatWithAI } from "../services/aiService";

export default function CodeReview() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const reviewCode = async () => {
    if (!code.trim()) return;

    setLoading(true);

    try {
      const prompt = `
You are a Senior Software Engineer.

Review the following code.

Give:

1. Bugs
2. Improvements
3. Time Complexity
4. Space Complexity
5. Best Practice
6. Optimized Code

Code:

${code}
`;

      const reply = await chatWithAI(prompt);

      setReview(reply);

    } catch (err) {

      setReview("Something went wrong");

    }

    setLoading(false);
  };

  return (
    <Layout>

      <h1 className="text-3xl font-bold mb-8">
        AI Code Review
      </h1>

      <textarea
        rows="15"
        value={code}
        onChange={(e)=>setCode(e.target.value)}
        placeholder="Paste your code..."
        className="w-full bg-slate-900 rounded-xl p-5 border border-slate-700 outline-none"
      />

      <button
        onClick={reviewCode}
        className="bg-cyan-600 hover:bg-cyan-700 px-8 py-3 rounded-xl mt-5"
      >
        {loading ? "Reviewing..." : "Review Code"}
      </button>

      {review && (

        <div className="mt-8 bg-slate-900 rounded-xl p-6 whitespace-pre-wrap">

          {review}

        </div>

      )}

    </Layout>
  );
}