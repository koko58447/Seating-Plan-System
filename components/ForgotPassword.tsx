import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconMail } from './icons';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle the API call here.
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-light flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl flex overflow-hidden">
        
        {/* Left Panel: Branding & Information */}
        <div className="w-1/2 bg-primary text-white p-12 hidden md:flex flex-col justify-center items-center text-center">
           <h1 className="text-4xl font-bold mb-4 tracking-tight">Password Reset</h1>
           <p className="text-gray-300 leading-relaxed">
             Enter your email address below, and we'll send you a link to reset your password and get you back on track.
           </p>
           <div className="mt-8 w-48 h-1 bg-highlight rounded-full"></div>
        </div>

        {/* Right Panel: Form */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 flex items-center">
          <div className="w-full">
            {submitted ? (
              <div className="text-center">
                <h2 className="text-2xl font-bold text-primary mb-4">Request Sent</h2>
                <p className="text-light-text mb-6">
                  If an account with the email <span className="font-semibold text-primary">{email}</span> exists, you will receive a password reset link shortly.
                </p>
                <Link
                  to="/login"
                  className="inline-block py-2 px-4 text-sm font-semibold text-white rounded-lg bg-highlight hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-highlight transition-colors duration-300"
                >
                  Return to Sign In
                </Link>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-primary mb-4 text-center">
                  Forgot Password?
                </h2>
                <p className="text-center text-light-text mb-8">
                  No problem. We'll help you reset it.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <IconMail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email-address"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent transition-all"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="w-full py-3 px-4 text-sm font-semibold text-white rounded-lg bg-highlight hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-highlight transition-colors duration-300"
                    >
                      Send Password Reset Link
                    </button>
                  </div>
                </form>

                <div className="mt-6 text-center">
                    <Link to="/login" className="text-sm text-light-text hover:text-highlight transition-colors">
                        Remember your password? Sign In
                    </Link>
                </div>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ForgotPassword;
