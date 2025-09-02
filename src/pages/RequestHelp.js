import React, { useState } from 'react';
import axios from 'axios';

const RequestHelp = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    description: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/help', formData);
      alert('Help request submitted successfully!');
      setFormData({ name: '', phone: '', location: '', description: '' });
    } catch (err) {
      console.error('Error submitting help request:', err);
      alert('Failed to submit request. Try again.');
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-indigo-600 mb-4">🆘 Submit Help Request</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700">Your Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-gray-700">Phone Number</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-gray-700">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-gray-700">Describe Your Need</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default RequestHelp;
