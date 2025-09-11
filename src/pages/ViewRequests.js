import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';

const ViewRequests = () => {
  const [requests, setRequests] = useState([]);

  // Fetch all help requests from backend
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/help');
        const data = await res.json();
        setRequests(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchRequests();
  }, []);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto mt-10 px-4">
        <h2 className="text-4xl font-bold mb-8 text-center text-green-600">
          Ongoing Help Requests
        </h2>

        {requests.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No help requests found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map((req) => (
              <div
                key={req._id}
                className="bg-gradient-to-tr from-green-100 to-blue-100 border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition transform hover:scale-105"
              >
                <h3 className="text-2xl font-bold mb-2 text-indigo-700">
                  {req.name}
                </h3>
                <p>
                  <span className="font-semibold">Contact:</span> {req.phone}
                </p>
                <p>
                  <span className="font-semibold">Location:</span> {req.location}
                </p>
                <p className="mt-2">
                  <span className="font-semibold">Description:</span> {req.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ViewRequests;
