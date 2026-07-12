import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Bot,
  Bug,
  FileText,
  FileCode,
  Code2,
  Github,
  Settings,
  Plus,
  User,
  LogOut,
} from "lucide-react";

const menus = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "AI Chat",
    path: "/chat",
    icon: Bot,
  },
  {
    name: "Code Review",
    path: "/review",
    icon: FileCode,
  },
  {
    name: "Bug Fixer",
    path: "/bug-fixer",
    icon: Bug,
  },
  {
    name: "Resume",
    path: "/resume",
    icon: FileText,
  },
  {
    name: "Code Generator",
    path: "/code-generator",
    icon: Code2,
  },
  {
    name: "GitHub Analyzer",
    path: "/github",
    icon: Github,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: User,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <aside className="w-64 h-screen bg-slate-900 border-r border-slate-700 flex flex-col">

      {/* Logo */}
      <div className="text-2xl font-bold p-6 text-cyan-400">
        AI Engineer
      </div>

      {/* User Card */}
      <div className="px-4 pb-4">
        <div className="bg-slate-800 rounded-xl p-4 text-center">

          <img
            src={user?.photo}
            alt="profile"
            className="w-16 h-16 rounded-full mx-auto border-2 border-cyan-500 object-cover"
          />

          <h3 className="text-white mt-3 font-semibold">
            {user?.name}
          </h3>

          <p className="text-slate-400 text-xs truncate">
            {user?.email}
          </p>

        </div>
      </div>

      {/* New Chat */}
      <div className="px-4">
        <button
          className="w-full bg-cyan-600 hover:bg-cyan-700 rounded-lg py-3 mb-6 flex justify-center items-center gap-2 text-white"
          onClick={() => {
            localStorage.removeItem("chatHistory");
            navigate("/chat");
          }}
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      {/* Menu */}
      <nav className="px-4 flex-1">
        {menus.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                  isActive
                    ? "bg-cyan-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
            {/* Recent Chats */}
      <div className="p-4 border-t border-slate-700 max-h-60 overflow-y-auto">
        <h3 className="text-slate-400 text-sm mb-3">
          Recent Chats
        </h3>

        {(JSON.parse(localStorage.getItem("allChats")) || []).length === 0 ? (
          <p className="text-slate-500 text-xs">
            No recent chats
          </p>
        ) : (
          (JSON.parse(localStorage.getItem("allChats")) || []).map(
            (chat, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-lg p-3 mb-2 text-sm cursor-pointer hover:bg-slate-700"
              >
                {chat.title}
              </div>
            )
          )
        )}
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/login");
          }}
          className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg flex items-center justify-center gap-2 text-white"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

    </aside>
  );
}