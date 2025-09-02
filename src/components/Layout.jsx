import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">Community HelpHub</h1>
        <nav className="space-x-4">
          <a href="/" className="text-indigo-600 hover:underline">Home</a>
          <a href="/login" className="text-indigo-600 hover:underline">Login</a>
          <a href="/register" className="text-indigo-600 hover:underline">Register</a>
        </nav>
      </header>
      <main className="p-4 max-w-3xl mx-auto">{children}</main>
      <footer className="mt-10 text-center text-sm text-gray-500">
        © 2025 Community HelpHub. All rights reserved.
      </footer>
    </div>
  );
};

export default Layout;
