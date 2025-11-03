import React from "react";

const Layout = ({ children }) => {
  return (
    <main className="w-full min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 px-6 sm:px-10 py-10">
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </main>
  );
};

export default Layout;
