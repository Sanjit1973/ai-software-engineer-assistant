import Layout from "../components/layout/Layout";
import { useState } from "react";

export default function Settings() {

  const [theme, setTheme] = useState("Dark");

  return (
    <Layout>

      <h1 className="text-3xl font-bold mb-8">
        Settings
      </h1>

      <div className="bg-slate-900 rounded-xl p-6 space-y-6">

        <div>

          <label className="block mb-2">
            Theme
          </label>

          <select
            value={theme}
            onChange={(e)=>setTheme(e.target.value)}
            className="bg-slate-800 p-3 rounded-lg w-full"
          >

            <option>Dark</option>

            <option>Light</option>

          </select>

        </div>

        <div>

          <button
            onClick={()=>{
              localStorage.clear();
              alert("All Chats Deleted");
            }}
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
          >

            Clear All Chats

          </button>

        </div>

      </div>

    </Layout>
  );

}