import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App'; // Your main App component
import Admin from './components/Admin'; // Admin panel component

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <Router> {/* Ensure your entire app is wrapped inside Router */}
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>

  </Router>
);
