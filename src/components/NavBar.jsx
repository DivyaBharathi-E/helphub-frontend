import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className="bg-indigo-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">
        <Link to="/">Community HelpHub</Link>
      </h1>
      <div className="space-x-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/register" className="hover:underline">Register</Link>
        <Link to="/login" className="hover:underline">Login</Link>
        <Link to="/request-help" className="hover:underline">Request Help</Link>
        <Link to="/view-requests" className="hover:underline">View Requests</Link>
      </div>
    </nav>
  );
};

export default NavBar;
