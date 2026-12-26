import React from "react";
import { data, useNavigate } from "react-router";
import { useForm } from "react-hook-form"

const RegisterPage = () => {
  const navigate = useNavigate();
   

  const {register,handleSubmit,reset,formState:{errors},}=useForm({});

  const inputStyle =
    "w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 sm:p-10">
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-xl bg-indigo-600 text-white text-2xl font-bold">
            R
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
          <p className="text-gray-500 mt-2 text-sm">
            Please enter your details to create an account.
          </p>
        </div>

        <form onSubmit={handleSubmit((data)=>{
            console.log(data)
        })} 
        className="space-y-5">
          <div>
            <input 
            {...register("name",{required:"Enetr valid name"})}
              type="text"
              placeholder="Enter your full name"
              className={inputStyle}
            />
          </div>

          <div>
            <input
             {...register("email",{required:"Enetr valid name"})}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div>
            <input
            {...register("password",{required:"Enetr valid name"})}
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 pr-20 rounded-lg border border-gray-300 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <button
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-7">
          Already have an account?
          <button
            onClick={() => navigate("/login")}
            className="text-indigo-600 cursor-pointer font-semibold hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
