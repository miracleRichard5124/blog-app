import React, { useEffect } from "react";

const Toast = ({ message, type = "info", duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      const toast = document.getElementById("toast");
      if (toast) toast.style.display = "none";
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const colors = {
    success: "bg-green-100 text-green-700 border-green-400",
    error: "bg-red-100 text-red-700 border-red-400",
    info: "bg-blue-100 text-blue-700 border-blue-400",
  };

  return (
    <div
      id="toast"
      className={`fixed bottom-6 right-6 border px-4 py-3 rounded-lg shadow-md ${colors[type]} transition`}
    >
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
};

export default Toast;
