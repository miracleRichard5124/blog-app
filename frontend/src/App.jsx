import { useState } from "react";
import Navbar from "./components/Navbar";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import { AuthProvider, useAuthContext } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

function AppContent() {
  const { user } = useAuthContext();
  const { theme } = useTheme();
  const [view, setView] = useState("home");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {user && <Navbar setView={setView} currentView={view} />}

      <div className="max-w-4xl mx-auto px-4 py-6">
        <Routes>
          {!user ? (
            <>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Home />} />
              <Route path="/create" element={<CreatePost />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </div>

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: document.documentElement.classList.contains("dark")
              ? "#1f2937" // dark gray
              : "#fff", // white
            color: document.documentElement.classList.contains("dark")
              ? "#f3f4f6"
              : "#111827",
            border: document.documentElement.classList.contains("dark")
              ? "1px solid #374151"
              : "1px solid #e5e7eb",
          },
          duration: 3000,
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
