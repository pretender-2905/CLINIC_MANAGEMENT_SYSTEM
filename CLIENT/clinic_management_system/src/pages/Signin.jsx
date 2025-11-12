import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppRoutes from '../../constants/constant';

export default function Signin() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    setError("")
    try{
        if (!formData.email || !formData.password ) {
      alert('Please fill in all fields');
      return;
    }

    const res = await axios.post(AppRoutes.signin, formData)
    console.log("response from backend=> ", res.data.data)
    setFormData({
        email:"",
        password:""
    })
   
    }catch (err) {
    // Check if err.response exists (axios error)
    if (err.response) {
      if (err.response.status === 404) {
        setError("Email not found. Please check your email.");
        
      } else if (err.response.status === 401) {
        setError("Incorrect password. Please try again.");
        
      } else {
        setError(err.response.data.message || "Something went wrong!");
        
      }
    } else {
      // Network or other errors
      setError("Something went wrong, try again later or check your network connection!");
      
    }
  }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Card */}
        <div className="bg-gray-800/60 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700/50 p-8 transform transition-all duration-500 hover:shadow-blue-500/10">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-block p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Sign In</h1>
            <p className="text-gray-400">Join our healthcare platform today</p>
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            

            {/* Email Field */}
            <div className="animate-slide-up" style={{animationDelay: '0.2s'}}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-500"
                placeholder="john@example.com"
              />
            </div>

            {/* Password Field */}
            <div className="animate-slide-up" style={{animationDelay: '0.3s'}}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-500"
                placeholder="••••••••"
              />
            </div>

            

           

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-blue-500/50 animate-slide-up"
              style={{animationDelay: '0.6s'}}
            >
              Sign In
            </button>
          </div>

          {error && <div style={{ color: "red", marginTop: "10px" }}>{error}</div>}


          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Don't have an account?{' '}
              <a onClick={()=> navigate("/signup")} href="#" className="text-blue-500 hover:text-blue-400 font-medium transition">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}