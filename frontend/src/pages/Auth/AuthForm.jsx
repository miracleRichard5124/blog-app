import React, { useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { validateEmail, validatePassword } from "../../utils/validators";
import Spinner from "../../components/Spinner";
import toast from "react-hot-toast";

const AuthForm = ({ type }) => {
  const { login, register } = useAuthContext();
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(form.email)) {
      return toast.error("Invalid email address");
    }

    if (!validatePassword(form.password)) {
      return toast.error(
        "Password must be at least 6 characters long"
      );
    }

    setLoading(true);
    const action = type === "login" ? login : register;
    const res = await action(form);
    setLoading(false);

    if (res.success) {
      toast.success(
        type === "login" ? "Login Successful!" : "Account created successfully!"
      );
    } else {
      toast.error(res.message || "Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 px-4 transition-colors duration-300">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 transition-all duration-300"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">
          {type === "login" ? "Welcome Back 👋" : "Create An Account 📝"}
        </h2>

        <p className="text-gray-500 dark:text-gray-400 text-center mb-8">
          {type === "login"
            ? "Sign in to continue to your account"
            : "Fill in the details below to get started"}
        </p>

        {type === "signup" && (
          <div className="mb-4">
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              className="w-full border border-gray-300 dark:border-gray-600 bg-transparent text-gray-900 dark:text-gray-100 rounded-md px-3 py-3 focus:outline-none focus:ring focus:ring-blue-500"
              required
            />
          </div>
        )}

        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            className="w-full border border-gray-300 dark:border-gray-600 bg-transparent text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            autoComplete={
              type === "login" ? "current-password" : "new-password"
            }
            className="w-full border border-gray-300 dark:border-gray-600 bg-transparent text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-500"
            required
          />
        </div>

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-md py-2 transition"
          disabled={loading}
        >
          {loading ? <Spinner small /> : type === "login" ? "Login" : "Sign Up"}
        </button>

        <div className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
          {type === "login" ? (
            <p>
              Don't have an account?{" "}
              <a
                href="/signup"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                Sign Up
              </a>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <a
                href="/login"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                Login
              </a>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default AuthForm;
