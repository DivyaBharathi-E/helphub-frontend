// src/components/HelpRequestForm.jsx
import React, { useState } from 'react';
import axios from 'axios';

const HelpRequestForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    description: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/help', formData);
      if (response.status === 201) {
        setMessage('✅ Help request submitted successfully!');
        setFormData({
          name: '',
          phone: '',
          location: '',
          description: ''
        });
      }
    } catch (error) {
      console.error('❌ Submission failed:', error);
      setMessage('❌ Submission failed. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
      /><br /><br />
      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        required
      /><br /><br />
      <input
        type="text"
        name="location"
        placeholder="Location"
        value={formData.location}
        onChange={handleChange}
        required
      /><br /><br />
      <textarea
        name="description"
        placeholder="Describe your need..."
        value={formData.description}
        onChange={handleChange}
        required
      /><br /><br />
      <button type="submit">Submit Request</button>
      {message && <p style={{ marginTop: '1rem', color: 'green' }}>{message}</p>}
    </form>
  );
};

export default HelpRequestForm;
