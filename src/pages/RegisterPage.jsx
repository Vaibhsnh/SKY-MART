import React, { useState } from "react";
import { Link } from "react-router";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  ArrowRight
} from "lucide-react";  

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#080B14] flex items-center justify-center px-4 py-10 relative overflow-hidden">

      {/* Background Effects */}
      <div className="absolute top-[-150px] left-[-100px] w-[350px] h-[350px] bg-indigo-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-150px] right-[-100px] w-[350px] h-[350px] bg-purple-600/20 blur-[120px] rounded-full"></div>

      {/* Main Container */}
      <div className="relative w-full max-w-[1050px] grid grid-cols-1 md:grid-cols-2 bg-[#111624] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between p-10 lg:p-14 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 relative overflow-hidden">

          <div className="absolute w-72 h-72 border border-white/10 rounded-full -top-20 -right-20"></div>
          <div className="absolute w-96 h-96 border border-white/10 rounded-full -bottom-40 -left-20"></div>

          <div className="relative z-10">
            <h2 className="text-white text-2xl font-bold tracking-tight">
              Nexora<span className="text-indigo-200">.</span>
            </h2>
          </div>

          <div className="relative z-10 my-12">
            <span className="text-indigo-200 text-sm font-semibold uppercase tracking-[3px]">
              Start your journey
            </span>

            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mt-5">
              Build something
              <span className="text-indigo-200"> extraordinary.</span>
            </h1>

            <p className="text-indigo-100/80 mt-6 leading-7 max-w-sm">
              Create your account and unlock a smarter way to manage your
              experience. Everything starts with one simple step.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-pink-400 border-2 border-indigo-700"></div>
                <div className="w-10 h-10 rounded-full bg-yellow-300 border-2 border-indigo-700"></div>
                <div className="w-10 h-10 rounded-full bg-cyan-300 border-2 border-indigo-700"></div>
              </div>
              <p className="text-sm text-indigo-100">
                Join a growing community
              </p>
            </div>
          </div>

          <p className="relative z-10 text-xs text-indigo-200/60">
            © 2026 Nexora. All rights reserved.
          </p>
        </div>

        {/* Right Section - Form */}
        <div className="p-7 sm:p-10 lg:p-14">

          {/* Mobile Logo */}
          <div className="md:hidden mb-8">
            <h2 className="text-white text-2xl font-bold">
              Nexora<span className="text-indigo-400">.</span>
            </h2>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white">
              Create account
            </h1>
            <p className="text-gray-400 mt-2 text-sm">
              Get started with your free account today.
            </p>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3 mb-7">
            <button type="button" className="flex items-center justify-center gap-2 border border-white/10 hover:bg-white/5 text-gray-200 py-3 rounded-xl transition">
              {/* <Github size={18} /> */}
              <span className="text-sm font-medium">GitHub</span>
            </button>

            <button type="button" className="flex items-center justify-center gap-2 border border-white/10 hover:bg-white/5 text-gray-200 py-3 rounded-xl transition">
              {/* <Globe size={18} /> */}
              <span className="text-sm font-medium">Google</span>
            </button>
          </div>

          <div className="flex items-center gap-4 mb-7">
            <div className="h-px bg-white/10 flex-1"></div>
            <span className="text-xs text-gray-500">OR REGISTER WITH EMAIL</span>
            <div className="h-px bg-white/10 flex-1"></div>
          </div>

          <form className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-[#0B101C] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-600 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-[#0B101C] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-600 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  className="w-full bg-[#0B101C] border border-white/10 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder:text-gray-600 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 accent-indigo-500"
              />
              <label htmlFor="terms" className="text-sm text-gray-400 leading-5">
                I agree to the <a href="#" className="text-indigo-400 hover:text-indigo-300">Terms of Service</a> and <a href="#" className="text-indigo-400 hover:text-indigo-300">Privacy Policy</a>.
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30 group"
            >
              Create account
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-400 mt-8">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold transition">
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
