'use client';

import Link from 'next/link';
import { Mail, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Password reset request for:', email);
    setIsSubmitted(true);
    // Add your password reset logic here
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Gradient Background */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#2c3e50] via-[#34495e] to-[#A35A46] items-center justify-center relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 left-20 w-40 h-40 bg-white/10 rounded-3xl backdrop-blur-sm"></div>
        <div className="absolute bottom-32 left-32 w-64 h-64 bg-white/5 rounded-3xl backdrop-blur-sm"></div>
        
        <div className="text-center z-10 px-12">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-2xl">
              <div className="flex items-center gap-2">
                <div className="w-8 h-2 bg-[#A35A46] rounded-full"></div>
                <div className="w-6 h-2 bg-[#A35A46] rounded-full"></div>
                <div className="w-4 h-2 bg-[#A35A46] rounded-full"></div>
              </div>
              <p className="text-[#2c3e50] font-bold text-xl mt-2">ZEA CARGO</p>
            </div>
          </div>

          <h1 className="text-5xl font-bold text-white mb-4">Need Help?</h1>
          <p className="text-xl text-white/90">
            We'll help you reset your password and get back to managing your deliveries
          </p>
        </div>
      </div>

      {/* Right Side - Forgot Password Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 p-8">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            {!isSubmitted ? (
              <>
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#A35A46]/10 rounded-full mb-4">
                    <Mail className="w-8 h-8 text-[#A35A46]" />
                  </div>
                  <h2 className="text-3xl font-bold text-[#2c3e50] mb-2">Forgot Password?</h2>
                  <p className="text-gray-600">
                    No worries! Enter your email and we'll send you reset instructions
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email Input */}
                  <div>
                    <label className="block text-sm font-semibold text-[#2c3e50] mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A35A46] focus:border-transparent transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Reset Password Button */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-[#2c3e50] to-[#A35A46] text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-[1.02] transition-all"
                  >
                    Send Reset Link
                  </button>
                </form>

                {/* Back to Login */}
                <Link 
                  href="/login" 
                  className="flex items-center justify-center gap-2 mt-6 text-gray-600 hover:text-[#A35A46] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="font-medium">Back to Sign In</span>
                </Link>
              </>
            ) : (
              <>
                {/* Success Message */}
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-[#2c3e50] mb-2">Check Your Email</h2>
                  <p className="text-gray-600 mb-6">
                    We've sent password reset instructions to<br />
                    <span className="font-semibold text-[#A35A46]">{email}</span>
                  </p>
                  <p className="text-sm text-gray-500 mb-8">
                    Didn't receive the email? Check your spam folder or{' '}
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-[#A35A46] hover:text-[#8B4A36] font-medium"
                    >
                      try again
                    </button>
                  </p>

                  {/* Back to Login Button */}
                  <Link 
                    href="/login"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#2c3e50] to-[#A35A46] text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-[1.02] transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Sign In
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}