// import Layout from "./components/layout/Layout";
// import AppRoutes from "./routes/AppRoutes";
// import { useLocation } from "react-router-dom";

// function AppContent() {
//   const location = useLocation();

//   // Login page par Sidebar mat dikhana
//   if (location.pathname === "/login") {
//     return <AppRoutes />;
//   }

//   return (
//     <Layout>
//       <AppRoutes />
//     </Layout>
//   );
// }

// export default function App() {
//   return <AppContent />;
// }



import AppRoutes from "./routes/AppRoutes";


export default function App() {
  return <AppRoutes />;
}