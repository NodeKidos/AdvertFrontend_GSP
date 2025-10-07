// src/Pages/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import notFoundImage from '../assets/404.png'; // place your image in assets folder

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-yellow-50 p-6">
      <img src={notFoundImage} alt="404 - Page Not Found" className="w-2/3 md:w-1/3 mb-6 rounded-2xl" />
      <h1 className="text-3xl md:text-5xl font-bold text-amber-900 mb-4">Page Not Found</h1>
      <p className="text-lg text-gray-700 mb-6">Oops! The page you're looking for doesn't exist.</p>
      <Link to="/" className="px-6 py-2 bg-amber-900 text-white rounded-full hover:bg-amber-800 transition">Go to Home</Link>
    </div>
  );
}
