import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isFocused, setIsFocused] = useState({ email: false });
  const [submitted, setSubmitted] = useState(false);

  const navigate = useNavigate();
  const handleBackToLogin = () => {
    navigate("/");
  };

  const handleFocus = (field) => {
    setIsFocused((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setIsFocused((prev) => ({ ...prev, [field]: false }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // 🔹 Here you can call your API (backend)
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header - Same as Login */}
      <div className="bg-grey shadow-lg">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4">
          <img src="/logo_login.png" alt="BSES Logo" className="h-12 sm:h-14" />
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-medium cursor-pointer"
            onClick={handleBackToLogin}
          >
            Back to Login
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 items-center justify-center px-4 py-8">
        <div className="w-full max-w-6xl">
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col lg:flex-row">
            {/* Left Branding Panel - Same as Login */}
            <div className="w-full lg:w-2/3 relative hidden md:flex">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"></div>
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e2e8f0' fill-opacity='0.3'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3Ccircle cx='37' cy='37' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
                }}
              ></div>

              <div className="relative p-6 sm:p-12 flex items-center justify-center h-full">
                <div className="text-center max-w-lg">
                  <div className="mb-8 sm:mb-12 relative">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-6 sm:mb-8 relative group">
                      <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-full blur-lg opacity-20 group-hover:opacity-30 transition duration-500"></div>
                      <div className="relative w-full h-full bg-white rounded-full flex items-center justify-center shadow-2xl border border-slate-200/50">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-12 h-12 sm:w-16 sm:h-16 text-blue-600"
                        >
                          <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12A3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5a3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97c0-.33-.03-.66-.07-1l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.34-.07.67-.07 1c0 .33.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.66Z" />
                        </svg>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                        Equipment Maintenance System
                      </h1>
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-6">
                    <div className="p-4 sm:p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg">
                      <h2 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-blue-700 to-blue-600 bg-clip-text text-transparent mb-2">
                        BSES Rajdhani Power Ltd.
                      </h2>
                      <p className="text-slate-600 text-xs sm:text-sm">
                        Powering Delhi's Future
                      </p>
                    </div>

                    <div className="p-4 sm:p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg">
                      <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-indigo-700 to-purple-600 bg-clip-text text-transparent mb-2">
                        BSES Yamuna Power Ltd.
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm">
                        Reliable Energy Solutions
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel - Forgot Password Form */}
            <div className="w-full lg:w-1/3 bg-white/90 backdrop-blur-sm border-t lg:border-t-0 lg:border-l border-slate-200/50">
              <div className="h-full flex flex-col justify-center p-6 sm:p-10">
                <div className="text-center mb-6 sm:mb-8">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">
                    Reset Your Password
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base">
                    Enter your email to receive a reset link
                  </p>
                  <div className="w-10 sm:w-12 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto mt-4"></div>
                </div>

                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                    {/* Email Input */}
                    <div className="group">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onFocus={() => handleFocus("email")}
                          onBlur={() => handleBlur("email")}
                          placeholder="Enter your registered email"
                          className={`w-full px-4 py-3 sm:py-4 bg-slate-50/50 border-2 rounded-xl transition-all duration-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white ${
                            isFocused.email
                              ? "border-blue-500 shadow-lg shadow-blue-500/20"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                          required
                        />
                      </div>
                    </div>

                    {/* Send Reset Link Button */}
                    <div className="pt-2 sm:pt-4">
                      <button
                        type="submit"
                        className="group relative w-full overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                        <div className="relative w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 sm:py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transform hover:-translate-y-0.5">
                          <span className="relative z-10">Send Reset Link</span>
                        </div>
                      </button>
                    </div>

                    {/* Back to Login */}
                    <div className="text-center pt-2 sm:pt-4">
                      <button
                        onClick={handleBackToLogin}
                        className="text-xs sm:text-sm text-slate-600 hover:text-blue-600 transition-colors duration-200 font-medium"
                      >
                        Back to Login
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center">
                    <div className="mb-6">
                      <svg
                        className="w-16 h-16 text-green-500 mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      Reset Link Sent!
                    </h3>
                    <p className="text-slate-600 text-sm mb-6">
                      We've sent a password reset link to your email address.
                    </p>
                    <button
                      onClick={handleBackToLogin}
                      className="text-sm bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-2 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-blue-500/30"
                    >
                      Return to Login
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;