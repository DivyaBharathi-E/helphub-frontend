import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
      <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-center">Welcome to Community HelpHub</h1>
      <p className="text-lg sm:text-xl text-gray-700 mb-6 text-center">
        A platform that connects people in need with kind-hearted volunteers.
      </p>

      <img
        src="/images/hand-image.jpg"
        alt="Helping Hands"
        className="w-64 sm:w-96 h-auto mb-6 rounded shadow-md"
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigate('/request-help')}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-all duration-300"
        >
          I Need Help
        </button>
        <button
          onClick={() => navigate('/view-requests')}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-all duration-300"
        >
          I Want to Help
        </button>
      </div>
    </div>
  );
};

export default Home;
