import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Profile from "../pages/Profile";
import Dashboard from "../pages/Dashboard";
import AIChat from "../pages/AIChat";
import CodeReview from "../pages/CodeReview";
import ResumeAnalyzer from "../pages/ResumeAnalyzer";
import BugFixer from "../pages/BugFixer";
import CodeGenerator from "../pages/CodeGenerator";
import GitHubAnalyzer from "../pages/GitHubAnalyzer";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <AIChat />
          </ProtectedRoute>
        }
      />

      <Route
        path="/review"
        element={
          <ProtectedRoute>
            <CodeReview />
          </ProtectedRoute>
        }
      />

      <Route
        path="/resume"
        element={
          <ProtectedRoute>
            <ResumeAnalyzer />
          </ProtectedRoute>
        }
      />

      <Route
        path="/bug-fixer"
        element={
          <ProtectedRoute>
            <BugFixer />
          </ProtectedRoute>
        }
      />

      <Route
        path="/code-generator"
        element={
          <ProtectedRoute>
            <CodeGenerator />
          </ProtectedRoute>
        }
      />

      <Route
        path="/github"
        element={
          <ProtectedRoute>
            <GitHubAnalyzer />
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}