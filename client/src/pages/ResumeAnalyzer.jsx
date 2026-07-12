import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import Layout from "../components/layout/Layout";
import { chatWithAI } from "../services/aiService";

export default function ResumeAnalyzer() {

  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const onDrop = async (acceptedFiles) => {

    const file = acceptedFiles[0];

    if (!file) return;

    const arrayBuffer = await file.arrayBuffer();

const pdf = await pdfjsLib.getDocument({
  data: arrayBuffer,
}).promise;

let text = "";

for (let i = 1; i <= pdf.numPages; i++) {
  const page = await pdf.getPage(i);

  const content = await page.getTextContent();

  text += content.items.map(item => item.str).join(" ");
}
    const shortText = text.slice(0, 8000);

    setLoading(true);

    const prompt = `
You are an ATS Resume Analyzer.

Analyze this resume.

Give:

1 ATS Score

2 Strengths

3 Weakness

4 Missing Skills

5 Improvement Suggestions

Resume:

${shortText}
`;

    const reply = await chatWithAI(prompt);

    setAnalysis(reply);

    setLoading(false);

  };

  const {getRootProps,getInputProps}=useDropzone({
    onDrop
  });

  return(

<Layout>

<div className="mb-8">

  <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
    AI Resume Analyzer
  </h1>

  <p className="text-slate-400 mt-3 text-lg">
    Upload your resume and get ATS Score, Strengths, Weaknesses and AI Suggestions.
  </p>

</div>


<div
  {...getRootProps()}
  className="border-2 border-dashed border-cyan-500 bg-slate-900 hover:border-cyan-400 hover:bg-slate-800 transition-all duration-300 rounded-3xl p-16 text-center cursor-pointer shadow-xl"
>

  <input {...getInputProps()} />

  <div className="text-6xl mb-6">📄</div>

  <h2 className="text-2xl font-bold">
    Drag & Drop Your Resume
  </h2>

  <p className="text-slate-400 mt-3">
    PDF Only • ATS Analysis • AI Suggestions
  </p>

  <button className="mt-8 bg-cyan-600 hover:bg-cyan-700 px-8 py-3 rounded-xl font-semibold transition">
    Choose Resume
  </button>

</div>

{loading && (
  <div className="mt-8 bg-slate-900 rounded-2xl p-8 text-center">

    <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

    <h2 className="text-2xl font-bold mt-6">
      AI is analyzing your Resume...
    </h2>

    <p className="text-slate-400 mt-3">
      Checking ATS Score, Skills, Projects and Improvements...
    </p>

  </div>
)}

{
analysis &&

<div className="mt-10 bg-slate-900 rounded-3xl border border-slate-700 p-8 shadow-2xl">

  <h2 className="text-3xl font-bold mb-6 text-cyan-400">
    📊 AI Resume Report
  </h2>
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

  <div className="bg-green-600 rounded-2xl p-5">
    <p className="text-sm opacity-80">ATS Status</p>
    <h2 className="text-2xl font-bold mt-2">
      Passed ✅
    </h2>
  </div>

  <div className="bg-blue-600 rounded-2xl p-5">
    <p className="text-sm opacity-80">Projects</p>
    <h2 className="text-2xl font-bold mt-2">
      Good 💻
    </h2>
  </div>

  <div className="bg-purple-600 rounded-2xl p-5">
    <p className="text-sm opacity-80">Skills</p>
    <h2 className="text-2xl font-bold mt-2">
      Strong 🚀
    </h2>
  </div>

  <div className="bg-red-600 rounded-2xl p-5">
    <p className="text-sm opacity-80">Improvements</p>
    <h2 className="text-2xl font-bold mt-2">
      5 Tips 📄
    </h2>
  </div>

</div>

  <div className="whitespace-pre-wrap leading-8 text-slate-200">
    {analysis}
  </div>

</div>

}
<div className="flex justify-center mb-8">

  <div className="w-40 h-40 rounded-full border-[10px] border-cyan-500 flex flex-col items-center justify-center">

    <span className="text-5xl font-bold text-cyan-400">
      92
    </span>

    <span className="text-slate-400">
      ATS Score
    </span>

  </div>

</div>
</Layout>

)

}