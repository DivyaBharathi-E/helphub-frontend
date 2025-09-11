import React, { useState } from 'react';
import Layout from '../components/Layout';
import { FaUtensils, FaPills, FaHome, FaMapMarkerAlt } from 'react-icons/fa';

const SubmitHelp = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    category: '', // ✅ new field
    description: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCategory = (cat) => {
    setFormData((prev) => ({ ...prev, category: cat }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.category) {
      setMessage('❌ Please select a category!');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/help', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage('✅ Help request submitted successfully!');
        setFormData({ name: '', phone: '', location: '', category: '', description: '' });
      } else {
        setMessage(data.message || '❌ Failed to submit request');
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Error submitting request');
    }
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto mt-10 bg-gradient-to-tr from-green-50 to-blue-50 p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-center text-green-700">
          Submit Help Request
        </h2>

        {message && (
          <p className="text-center mb-4 text-lg font-medium text-red-500">{message}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
          <input
            name="phone"
            type="text"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
          <div>
            <label className="block text-gray-700 font-medium mb-1 flex items-center gap-1">
              <FaMapMarkerAlt /> Location
            </label>
            <input
              name="location"
              type="text"
              placeholder="Your Location"
              value={formData.location}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Select Category</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => handleCategory('Food')}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg border ${
                  formData.category === 'Food' ? 'bg-green-600 text-white' : 'bg-white'
                }`}
              >
                <FaUtensils /> Food
              </button>
              <button
                type="button"
                onClick={() => handleCategory('Medicine')}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg border ${
                  formData.category === 'Medicine' ? 'bg-green-600 text-white' : 'bg-white'
                }`}
              >
                <FaPills /> Medicine
              </button>
              <button
                type="button"
                onClick={() => handleCategory('Shelter')}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg border ${
                  formData.category === 'Shelter' ? 'bg-green-600 text-white' : 'bg-white'
                }`}
              >
                <FaHome /> Shelter
              </button>
            </div>
          </div>

          <textarea
            name="description"
            placeholder="Describe the help needed"
            value={formData.description}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 h-32 resize-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold transition duration-300"
          >
            Submit Request
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default SubmitHelp;
