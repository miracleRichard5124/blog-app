import React, { useEffect, useState } from "react";
import {
  Home,
  PlusCircle,
  Bell,
  User,
  Menu,
  LogOut,
  Sun,
  Moon,
  X,
} from "lucide-react";
import { useAuthContext } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const { logout } = useAuthContext();
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const html = document.documentElement;

  const toggleDarkMode = () => {
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  useEffect(() => {
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = (dark) => {
      if (dark) {
        html.classList.add("dark");
        localStorage.setItem("theme", "dark");
        setIsDark(true);
      } else {
        html.classList.remove("dark");
        localStorage.setItem("theme", "light");
        setIsDark(false);
      }
    };

    if (localStorage.getItem("theme")) {
      applyTheme(localStorage.getItem("theme") === "dark");
    } else {
      applyTheme(systemPrefersDark.matches);
    }

    const listener = (e) => applyTheme(e.matches);
    systemPrefersDark.addEventListener("change", listener);

    return () => systemPrefersDark.removeEventListener("change", listener);
  }, []);

  // Closes mobile menu and navigates
  const handleMenuClick = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50 w-full">
      <div className="flex justify-between items-center h-16 px-6 sm:px-10">
        {/* Left Section: Logo / Home */}
        <button
          onClick={() => handleMenuClick("/")}
          className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition flex items-center"
        >
          <Home className="w-6 h-6 mr-2" /> MERN Blog
        </button>

        {/* Right Section: Navigation / Actions */}
        <div className="flex items-center space-x-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            title="Toggle Dark Mode"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Create Post */}
          <button
            onClick={() => handleMenuClick("/create")}
            className={`hidden sm:flex items-center p-2 rounded-full transition ${
              location.pathname === "/create"
                ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-400"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white"
            }`}
            title="Create Post"
          >
            <PlusCircle className="w-6 h-6" />
          </button>

          {/* Notifications */}
          <button
            onClick={() => handleMenuClick("/notifications")}
            className={`hidden sm:flex p-2 rounded-full relative transition ${
              location.pathname === "/notifications"
                ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-400"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white"
            }`}
            title="Notifications"
          >
            <Bell className="w-6 h-6" />
            <span className="absolute top-0 right-0 block h-3 w-3 rounded-full ring-2 ring-white dark:ring-gray-800 bg-red-500"></span>
          </button>

          {/* Profile */}
          <button
            onClick={() => handleMenuClick("/profile")}
            className={`hidden sm:flex p-2 rounded-full transition ${
              location.pathname === "/profile"
                ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-400"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white"
            }`}
            title="Profile"
          >
            <User className="w-6 h-6" />
          </button>

          {/* Logout */}
          <button
            onClick={logout}
            className="flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-full text-white bg-red-500 hover:bg-red-600 transition shadow-sm"
          >
            <LogOut className="w-5 h-5 sm:mr-1" />
            <span className="hidden sm:inline">Logout</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden p-2 text-gray-600 dark:text-gray-300 focus:outline-none ml-2"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-end z-40">
          <div className="w-2/3 sm:w-1/3 bg-white dark:bg-gray-800 shadow-lg p-6 space-y-6 animate-slide-in">
            <button
              onClick={() => handleMenuClick("/create")}
              className="flex items-center space-x-2 text-gray-800 dark:text-gray-200"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Create Post</span>
            </button>

            <button
              onClick={() => handleMenuClick("/notifications")}
              className="flex items-center space-x-2 text-gray-800 dark:text-gray-200"
            >
              <Bell className="w-5 h-5" />
              <span>Notifications</span>
            </button>

            <button
              onClick={() => handleMenuClick("/profile")}
              className="flex items-center space-x-2 text-gray-800 dark:text-gray-200"
            >
              <User className="w-5 h-5" />
              <span>Profile</span>
            </button>

            <button
              onClick={logout}
              className="flex items-center space-x-2 text-red-500 hover:text-red-600"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
