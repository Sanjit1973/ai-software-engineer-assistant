import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#0F172A",
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top Navbar */}
        <Navbar />

        {/* Page Content */}
        <main
          style={{
            flex: 1,
            padding: "30px",
            overflowY: "auto",
            background: "#0F172A",
            color: "white",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}