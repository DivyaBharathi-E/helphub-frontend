import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';

const ViewRequests = () => {
  const [requests, setRequests] = useState([]);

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
      <h2 className="text-2xl font-bold mb-4">Ongoing Help Requests</h2>
      {requests.length === 0 ? (
        <p>No help requests found.</p>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div
              key={req._id}
              className="border p-4 rounded shadow hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold">{req.name}</h3>
              <p><strong>Contact:</strong> {req.phone}</p> {/* ✅ Fixed this line */}
              <p><strong>Location:</strong> {req.location}</p>
              <p><strong>Description:</strong> {req.description}</p>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default ViewRequests;
