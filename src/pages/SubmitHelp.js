import React, { useState } from 'react';
import Layout from '../components/Layout';

const SubmitHelp = () => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    location: '',
    description: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/help', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert('Help request submitted!');
        setFormData({ name: '', contact: '', location: '', description: '' });
      } else {
        alert(data.message || 'Failed to submit request');
      }
    } catch (err) {
      console.error(err);
      alert('Error submitting request');
    }
  };

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-4">Submit Help Request</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          type="text"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded"
          required
        />
        <input
          name="contact"
          type="text"
          placeholder="Contact Info"
          value={formData.contact}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded"
          required
        />
        <input
          name="location"
          type="text"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded"
          required
        />
        <textarea
          name="description"
          placeholder="Describe the help needed"
          value={formData.description}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded h-32"
          required
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Submit Request
        </button>
      </form>
    </Layout>
  );
};

export default SubmitHelp;
