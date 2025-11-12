import React, { useState } from 'react';
import axios from "axios"
import AppRoutes from '../../constants/constant';
import {  useNavigate } from 'react-router-dom';
export default function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: ''
  });
const [error, setError] = useState("");
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const navigate = useNavigate()

  const handleSubmit = async () => {
  try{
      if (!formData.name || !formData.email || !formData.password || !formData.phone || !formData.role) {
      alert('Please fill in all fields');
      return;
    }

    const res = await axios.post(AppRoutes.signup, formData)
    console.log("res=> ", res);
    console.log('Form submitted:', formData);
    alert('Registration successful! Check console for data.');
  }catch(err){
    if(err.message && err.response.status === 409){
        setError(err.response.data.message);
    }else{
        setError("Something went wrong please try again later or check your network connection!")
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
            <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
            <p className="text-gray-400">Join our healthcare platform today</p>
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            {/* Name Field */}
            <div className="animate-slide-up" style={{animationDelay: '0.1s'}}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-500"
                placeholder="John Doe"
              />
            </div>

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

            {/* Phone Field */}
            <div className="animate-slide-up" style={{animationDelay: '0.4s'}}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-500"
                placeholder="+92 300 1234567"
              />
            </div>

            {/* Role Field */}
            <div className="animate-slide-up" style={{animationDelay: '0.5s'}}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-500"
              >
                <option value="" className="bg-gray-800">Select a role</option>
                <option value="patient" className="bg-gray-800">Patient</option>
                <option value="doctor" className="bg-gray-800">Doctor</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-blue-500/50 animate-slide-up"
              style={{animationDelay: '0.6s'}}
            >
              Create Account
            </button>
          </div>
          {error && <div style={{ color: "red", marginTop: "10px" }}>{error}</div>}

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Already have an account?{' '}
              <a  onClick={()=> navigate("/signin")} href="#" className="text-blue-500 hover:text-blue-400 font-medium transition">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}