import React from "react";
import {useNavigate} from "react-router"
const LoginPage = () => {
const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 sm:p-10">
        {/* Heading */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-xl bg-indigo-600 text-white text-2xl font-bold">
            L
          </div>

          <h1 className="text-3xl font-bold text-gray-900">Welcome back</h1>

          <p className="text-gray-500 mt-2 text-sm">
            Please enter your details to sign in.
          </p>
        </div>

        <form className="space-y-5">
          <div>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 pr-20 rounded-lg border border-gray-300 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          {/* Login Button */}
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold py-3 rounded-lg transition duration-200">
            Sign In
          </button>
        </form>

        {/* Sign Up */}
        <p className="text-center text-sm text-gray-500 mt-7">
          Don't have an account?
          <button onClick={()=>navigate('/register')}  className="text-indigo-600 cursor-pointer font-semibold hover:underline">
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};
export default LoginPage;
