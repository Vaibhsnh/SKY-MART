import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Truck,
  ShieldCheck,
  Headset,
  Sparkles,
} from "lucide-react";
import { set, useForm } from "react-hook-form";
import { Auth } from "../context/AuthContext";
import { toast } from "react-toastify";

const LoginPage = () => {
  let { setLoggedInUser, registeredUsers } = useContext(Auth);
  const [showPassword, setShowPassword] = useState(false);
  let navigate = useNavigate();
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  let formSubmit = (data) => {
    let user = registeredUsers.find((val) => {
      return val.email === data.email && val.password === data.password;
    });

    if (!user) {
      toast.error("Invalid Credentials");
      reset();
      return;
    }

    console.log("LoginedUser->", user);
    setLoggedInUser(user);
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    toast.success("LoggedIn Successfully");
    navigate("/trendora");
    reset();
  };

  return (
    <div className="min-h-screen bg-[#09090F] text-white overflow-hidden">
      {/* Branding */}
      <div className="absolute top-0 left-0 w-full px-6 sm:px-10 lg:px-14 py-6 z-20">
        <Link to="/" className="text-2xl md:text-3xl font-black tracking-tight">
          Trend<span className="text-purple-500">ora.</span>
        </Link>
      </div>

      {/* Main Section */}
      <main className="relative min-h-screen max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12 px-5 sm:px-10 lg:px-14 pt-28 pb-12">
        {/* Left Hero Section */}
        <section className="relative min-h-[450px] lg:min-h-[650px] flex flex-col justify-end rounded-3xl overflow-hidden p-8 sm:p-12">
          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=85"
            alt="Trendora fashion collection"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10"></div>

          {/* Collection Badge */}
          <div className="absolute top-8 left-8 z-10">
            <span className="bg-purple-600/90 text-white text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full">
              New Collection 2026
            </span>
          </div>

          {/* Hero Content */}
          <div className="relative z-10">
            <p className="text-purple-300 uppercase tracking-[4px] text-xs sm:text-sm font-semibold mb-5">
              Your style. Your identity.
            </p>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight">
              Welcome
              <br />
              Back to
              <br />
              <span className="text-purple-400">Your Style.</span>
            </h1>

            <p className="text-gray-300 mt-6 max-w-md leading-7 text-sm sm:text-base">
              Your favourite styles are waiting for you. Sign in and continue
              exploring collections made to express who you are.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-4 mt-10 pt-7 border-t border-white/20">
              <div className="flex flex-col gap-3">
                <Truck size={23} className="text-purple-400" />
                <span className="text-xs sm:text-sm text-gray-300">
                  Free Shipping
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <ShieldCheck size={23} className="text-purple-400" />
                <span className="text-xs sm:text-sm text-gray-300">
                  Secure Payments
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <Headset size={23} className="text-purple-400" />
                <span className="text-xs sm:text-sm text-gray-300">
                  24/7 Support
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Login Section */}
        <section className="w-full max-w-xl mx-auto py-6 lg:py-0">
          {/* Heading */}
          <div className="mb-9">
            <div className="flex items-center gap-2 text-purple-400 text-sm font-semibold mb-4">
              <Sparkles size={16} />
              WELCOME BACK TO TRENDORA
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Sign <span className="text-purple-500">In</span>
            </h2>

            <p className="text-gray-400 mt-3 text-sm sm:text-base">
              Enter your credentials to access your account.
            </p>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3 mb-7">
            <button
              type="button"
              className="flex items-center justify-center gap-3 border border-white/15 rounded-xl py-3.5 hover:bg-white/5 transition"
            >
              <span className="font-bold text-lg">G</span>
              <span className="text-sm font-medium">Google</span>
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-3 border border-white/15 rounded-xl py-3.5 hover:bg-white/5 transition"
            >
              <span className="font-bold text-lg">A</span>
              <span className="text-sm font-medium">Apple</span>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-7">
            <div className="h-px bg-white/10 flex-1"></div>
            <span className="text-xs text-gray-500 tracking-widest">
              OR CONTINUE WITH EMAIL
            </span>
            <div className="h-px bg-white/10 flex-1"></div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  {...register("email", {
                    required: "Email is required.",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "Please enter a valid email.",
                    },
                  })}
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-[#171520] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white text-sm placeholder:text-gray-600 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 transition"
                />
                {errors.email && (
                  <p className="text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-300">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs sm:text-sm text-purple-400 hover:text-purple-300 transition"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  {...register("password", {
                    required: "Password is required.",
                    pattern: {
                      value: /^.{8,}$/,
                      message: "Password must be 8+ characters.",
                    },
                  })}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full bg-[#171520] border border-white/10 rounded-xl py-4 pl-12 pr-12 text-white text-sm placeholder:text-gray-600 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 transition"
                />
                {errors.password && (
                  <p className="text-sm text-red-600">
                    {errors.password.message}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-3 pt-1">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 accent-purple-500 cursor-pointer"
              />

              <label
                htmlFor="remember"
                className="text-sm text-gray-400 cursor-pointer"
              >
                Remember me
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 rounded-xl py-4 font-semibold text-white shadow-lg shadow-purple-900/30 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              Login to Account
              <ArrowRight
                size={19}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-sm text-gray-400 mt-8">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-purple-400 font-semibold hover:text-purple-300 transition"
            >
              Create Account
            </Link>
          </p>

          {/* Footer */}
          <p className="text-center text-xs text-gray-600 mt-10">
            © 2026 Trendora. All rights reserved.
          </p>
        </section>
      </main>
    </div>
  );
};

export default LoginPage;
