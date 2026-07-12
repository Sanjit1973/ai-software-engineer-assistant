import { Bell, Search } from "lucide-react";

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        height: "70px",
        background: "#111827",
        borderBottom: "1px solid #1E293B",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 30px",
      }}
    >
      {/* Search */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "#1E293B",
          borderRadius: "10px",
          padding: "10px 15px",
          width: "350px",
        }}
      >
        <Search size={18} color="#94A3B8" />

        <input
          placeholder="Search AI tools..."
          style={{
            marginLeft: "10px",
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "white",
            fontSize: "15px",
          }}
        />
      </div>

      {/* Right */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <Bell
          size={22}
          color="#CBD5E1"
          style={{ cursor: "pointer" }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <img
            src={
              user?.photo ||
              "https://ui-avatars.com/api/?name=User"
            }
            alt="user"
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              border: "2px solid #22D3EE",
            }}
          />

          <div>
            <div
              style={{
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              {user?.name}
            </div>

            <div
              style={{
                color: "#94A3B8",
                fontSize: "12px",
              }}
            >
              AI Engineer
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}