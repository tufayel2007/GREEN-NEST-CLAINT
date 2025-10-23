import React, { useState } from "react";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";

import { Mail, CheckCircle2, Loader2 } from "lucide-react";
import { app } from "./FirebasseConfig";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email!");
      return;
    }

    setLoading(true);
    const auth = getAuth(app);

    try {
      await sendPasswordResetEmail(auth, email);
      setSent(true);
    } catch (error) {
      console.error(error);
      alert("Email could not be sent! Please enter a valid email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-100 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-2xl border border-gray-200 text-center">
        {!sent ? (
          <>
            <h2 className="text-3xl font-bold text-blue-600 mb-2">
              Forgot Password?
            </h2>
            <p className="text-gray-600 mb-6">
              A password reset link will be sent to your registered email.
            </p>

            <form onSubmit={handleReset} className="space-y-5">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-md hover:bg-blue-700 transition-all active:scale-95"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" /> Sending...
                  </>
                ) : (
                  "Send Reset Link"
                )}
              </button>
            </form>

            <p className="text-sm mt-6 text-gray-500">
              Remember?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-semibold hover:underline"
              >
                Login
              </Link>
            </p>
          </>
        ) : (
          <div className="flex flex-col items-center">
            <CheckCircle2 className="text-green-500 w-16 h-16 mb-4" />
            <h3 className="text-2xl font-bold text-green-600">
              Reset link sent!
            </h3>
            <p className="text-gray-600 mt-2">
              Check your email and follow the instructions.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:bg-green-700 transition-all"
            >
              Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
