import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Bot,
  Bug,
  FileCode,
  FileText,
  User,
  Settings as SettingsIcon,
  LogOut,
  GitBranch,
} from "lucide-react";
const menu = [
  {
    name: "Dashboard",
    icon: <LayoutDashboard size={20} />,
    path: "/",
  },
  {
    name: "AI Chat",
    icon: <Bot size={20} />,
    path: "/chat",
  },
  {
    name: "Code Review",
    icon: <FileCode size={20} />,
    path: "/review",
  },
  {
    name: "Resume",
    icon: <FileText size={20} />,
    path: "/resume",
  },
  {
    name: "Profile",
    icon: <User size={20} />,
    path: "/profile",
  },
  {
    name: "Settings",
    icon: <SettingsIcon size={20} />,
    path: "/settings",
  },
{
  name: "GitHub Analyzer",
  icon: <GitBranch size={20} />,
  path: "/github",
},
];

export default function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        width: "260px",
        background: "#0F172A",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid #1E293B",
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: "24px",
          fontSize: "22px",
          fontWeight: "bold",
          color: "#22D3EE",
        }}
      >
        🤖 AI Assistant
      </div>

      {/* User Card */}
      <div
        style={{
          margin: "0 16px 24px",
          background: "#1E293B",
          borderRadius: "14px",
          padding: "18px",
          textAlign: "center",
        }}
      >
        <img
          src={
            user?.photo ||
            "https://ui-avatars.com/api/?name=User"
          }
          alt="profile"
          style={{
            width: "70px",
            height: "70px",
            borderRadius: "50%",
            border: "3px solid #22D3EE",
            objectFit: "cover",
          }}
        />

        <h3 style={{ marginTop: "12px", fontSize: "17px" }}>
          {user?.name || "Guest User"}
        </h3>

        <p
          style={{
            fontSize: "12px",
            color: "#94A3B8",
            marginTop: "5px",
            wordBreak: "break-word",
          }}
        >
          {user?.email || "Not Logged In"}
        </p>
      </div>

      {/* Menu */}
      <div style={{ flex: 1, padding: "0 16px" }}>
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: "12px",
              textDecoration: "none",
              color: "white",
              padding: "14px",
              borderRadius: "12px",
              marginBottom: "12px",
              background: isActive ? "#06B6D4" : "#1E293B",
              transition: "0.3s",
              fontWeight: 500,
            })}
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </div>

      {/* Logout */}
      <div style={{ padding: "16px" }}>
        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/login");
          }}
          style={{
            width: "100%",
            padding: "14px",
            background: "#DC2626",
            color: "white",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
            fontWeight: "bold",
            fontSize: "15px",
          }}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}