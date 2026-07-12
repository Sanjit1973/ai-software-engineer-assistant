import Layout from "../components/layout/Layout";
import { useEffect, useState } from "react";
import {
  MessageSquare,
  Bug,
  FileSearch,
  Code2,
  Settings,
  Activity,
} from "lucide-react";

const stats = [
  {
    title: "AI Chats",
    value: "128",
    change: "+18%",
    icon: MessageSquare,
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Code Reviews",
    value: "54",
    change: "+12%",
    icon: Code2,
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "Bug Fixes",
    value: "31",
    change: "+8%",
    icon: Bug,
    color: "from-red-500 to-rose-600",
  },
  {
    title: "Resume Analysis",
    value: "12",
    change: "+24%",
    icon: FileSearch,
    color: "from-purple-500 to-fuchsia-600",
  },
];

export default function Dashboard() {
  return (
    <Layout>
      {/* Heading */}

      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          👋 Welcome Back
        </h1>

        <p className="text-slate-400 mt-2">
          AI Software Engineer Assistant Dashboard
        </p>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

  {stats.map((item) => {

    const Icon = item.icon;

    return (

      <div
        key={item.title}
        className={`bg-gradient-to-r ${item.color} rounded-2xl p-6 shadow-xl hover:scale-105 transition-all duration-300`}
      >

        <div className="flex justify-between">

          <div>

            <p className="text-white/80">
              {item.title}
            </p>

            <h1 className="text-5xl font-bold mt-3">
              {item.value}
            </h1>

            <p className="mt-4 text-sm bg-white/20 inline-block px-3 py-1 rounded-full">
              {item.change}
            </p>

          </div>

          <div className="bg-white/20 p-3 rounded-xl h-fit">

            <Icon size={28} />

          </div>

        </div>

      </div>

    );

  })}

</div>
      {/* AI Tools */}

      <div className="mt-10 bg-slate-900 rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-5">
          🚀 Available AI Tools
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="bg-slate-800 rounded-xl p-5">
            🤖 AI Chat Assistant
          </div>

          <div className="bg-slate-800 rounded-xl p-5">
            💻 Code Review
          </div>

          <div className="bg-slate-800 rounded-xl p-5">
            🐞 Bug Fixer
          </div>

          <div className="bg-slate-800 rounded-xl p-5">
            📄 Resume Analyzer
          </div>

          <div className="bg-slate-800 rounded-xl p-5">
            ⚡ Code Generator
          </div>

          <div className="bg-slate-800 rounded-xl p-5">
            ⚙️ Settings
          </div>

        </div>

      </div>

      {/* Recent Activity */}

<div className="mt-10 bg-slate-900 rounded-3xl p-8 shadow-xl border border-slate-700">

  <div className="flex items-center gap-3 mb-8">

    <Activity className="text-cyan-400" size={28} />

    <h2 className="text-3xl font-bold">
      Recent Activity
    </h2>

  </div>

  <div className="space-y-6">

    <div className="flex items-start gap-4">

      <div className="w-4 h-4 rounded-full bg-cyan-500 mt-2"></div>

      <div>

        <h3 className="font-semibold text-lg">
          AI Chat Completed
        </h3>

        <p className="text-slate-400">
          Generated response successfully using AI.
        </p>

        <span className="text-cyan-400 text-sm">
          2 min ago
        </span>

      </div>

    </div>

    <div className="flex items-start gap-4">

      <div className="w-4 h-4 rounded-full bg-green-500 mt-2"></div>

      <div>

        <h3 className="font-semibold text-lg">
          Resume Analyzed
        </h3>

        <p className="text-slate-400">
          ATS score calculated successfully.
        </p>

        <span className="text-green-400 text-sm">
          15 min ago
        </span>

      </div>

    </div>

    <div className="flex items-start gap-4">

      <div className="w-4 h-4 rounded-full bg-yellow-500 mt-2"></div>

      <div>

        <h3 className="font-semibold text-lg">
          Code Review Generated
        </h3>

        <p className="text-slate-400">
          AI suggested improvements for your project.
        </p>

        <span className="text-yellow-400 text-sm">
          35 min ago
        </span>

      </div>

    </div>

    <div className="flex items-start gap-4">

      <div className="w-4 h-4 rounded-full bg-red-500 mt-2"></div>

      <div>

        <h3 className="font-semibold text-lg">
          Bug Fixed
        </h3>

        <p className="text-slate-400">
          Syntax issue resolved successfully.
        </p>

        <span className="text-red-400 text-sm">
          1 hour ago
        </span>

      </div>

    </div>

  </div>

</div>

      {/* AI Analytics */}

<div className="grid lg:grid-cols-2 gap-6 mt-10">

  {/* AI Usage */}

  <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700 shadow-xl">

    <h2 className="text-2xl font-bold mb-6">
      📊 AI Usage
    </h2>

    <div className="space-y-5">

      <div>
        <div className="flex justify-between mb-2">
          <span>AI Chat</span>
          <span>85%</span>
        </div>

        <div className="w-full bg-slate-700 rounded-full h-3">
          <div className="bg-cyan-500 h-3 rounded-full w-[85%]"></div>
        </div>
      </div>

      <div>
        <div className="flex justify-between mb-2">
          <span>Code Review</span>
          <span>72%</span>
        </div>

        <div className="w-full bg-slate-700 rounded-full h-3">
          <div className="bg-green-500 h-3 rounded-full w-[72%]"></div>
        </div>
      </div>

      <div>
        <div className="flex justify-between mb-2">
          <span>Resume Analyzer</span>
          <span>63%</span>
        </div>

        <div className="w-full bg-slate-700 rounded-full h-3">
          <div className="bg-purple-500 h-3 rounded-full w-[63%]"></div>
        </div>
      </div>

      <div>
        <div className="flex justify-between mb-2">
          <span>Bug Fixer</span>
          <span>91%</span>
        </div>

        <div className="w-full bg-slate-700 rounded-full h-3">
          <div className="bg-red-500 h-3 rounded-full w-[91%]"></div>
        </div>
      </div>

    </div>

  </div>

  {/* System Status */}

  <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700 shadow-xl">

    <h2 className="text-2xl font-bold mb-6">
      🚀 System Status
    </h2>

    <div className="space-y-5">

      <div className="flex justify-between">
        <span>AI Server</span>
        <span className="text-green-400">● Online</span>
      </div>

      <div className="flex justify-between">
        <span>Firebase</span>
        <span className="text-green-400">● Connected</span>
      </div>

      <div className="flex justify-between">
        <span>Database</span>
        <span className="text-yellow-400">● Syncing</span>
      </div>

      <div className="flex justify-between">
        <span>Storage</span>
        <span className="text-green-400">● Active</span>
      </div>

      <div className="flex justify-between">
        <span>API Status</span>
        <span className="text-green-400">● Running</span>
      </div>

    </div>

  </div>

</div>

      {/* Quick Actions */}

<div className="mt-10">

  <h2 className="text-3xl font-bold mb-6">
    ⚡ Quick Actions
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

    <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 shadow-xl">
      <div className="text-4xl">🤖</div>
      <h3 className="text-xl font-bold mt-4">New AI Chat</h3>
      <p className="text-white/80 mt-2">
        Start a conversation with AI.
      </p>
    </div>

    <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 shadow-xl">
      <div className="text-4xl">💻</div>
      <h3 className="text-xl font-bold mt-4">Code Review</h3>
      <p className="text-white/80 mt-2">
        Review your code instantly.
      </p>
    </div>

    <div className="bg-gradient-to-r from-red-600 to-rose-600 rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 shadow-xl">
      <div className="text-4xl">🐞</div>
      <h3 className="text-xl font-bold mt-4">Bug Fixer</h3>
      <p className="text-white/80 mt-2">
        Detect and fix bugs with AI.
      </p>
    </div>

    <div className="bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 shadow-xl">
      <div className="text-4xl">📄</div>
      <h3 className="text-xl font-bold mt-4">Resume Analyzer</h3>
      <p className="text-white/80 mt-2">
        Check ATS score and improve resume.
      </p>
    </div>

  </div>

</div>

    </Layout>
  );
}