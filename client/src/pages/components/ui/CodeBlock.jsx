import { Copy, Download } from "lucide-react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import toast from "react-hot-toast";

export default function CodeBlock({ language, code }) {

  const downloadCode = () => {

    const extensions = {
      java: "java",
      javascript: "js",
      js: "js",
      cpp: "cpp",
      c: "c",
      python: "py",
      py: "py",
      html: "html",
      css: "css",
      sql: "sql",
    };

    const ext = extensions[language] || "txt";

    const blob = new Blob([code], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = `code.${ext}`;
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="my-5 border border-slate-700 rounded-xl overflow-hidden">

      <div className="flex justify-between items-center bg-slate-900 px-4 py-3">

        <span className="uppercase text-cyan-400 font-semibold">
          {language}
        </span>

        <div className="flex gap-2">

          <CopyToClipboard
            text={code}
            onCopy={() => toast.success("Code Copied")}
          >
            <button className="hover:bg-slate-700 p-2 rounded">
              <Copy size={18} />
            </button>
          </CopyToClipboard>

          <button
            onClick={downloadCode}
            className="hover:bg-slate-700 p-2 rounded"
          >
            <Download size={18} />
          </button>

        </div>

      </div>

      <SyntaxHighlighter
        language={language}
        style={atomDark}
      >
        {code}
      </SyntaxHighlighter>

    </div>
  );
}