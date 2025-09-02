import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';

import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import RequestHelp from './pages/RequestHelp';
import ViewRequests from './pages/ViewRequests';

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/request-help" element={<RequestHelp />} />
        <Route path="/view-requests" element={<ViewRequests />} />
      </Routes>
    </Router>
  );
}

export default App;
