import React from "react";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="bg-slate-800 p-8 rounded-xl shadow-lg w-[400px]">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Login
        </h1>

        <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg">
          Continue with Google
        </button>
      </div>
    </div>
  );
}