import React, { useContext } from "react";
import {
  UserRound,
  Mail,
  ShieldCheck,
  ShoppingBag,
  Heart,
  LogOut,
  ArrowUpRight,
  ChevronRight,
  Package,
  CircleUserRound,
} from "lucide-react";
import { Auth } from "../context/AuthContext";
import { loginRegisterAuthHook } from "../hooks/loginRegisterAuthHook";

const UserAccountUI = () => {
  const { loggedInUser } = useContext(Auth);
  const { onLogout } = loginRegisterAuthHook();
  const userName = loggedInUser.name;
  const userEmail = loggedInUser.email;

  const avatarLetter = userName.charAt(0).toUpperCase();

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      {/* ==================== PAGE HEADER ==================== */}
      <section className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/35">
            <span>Trendora</span>
            <ChevronRight size={12} />
            <span className="text-[#D5C6A1]">My Account</span>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#D5C6A1]">
                Your Personal Space
              </span>

              <h1 className="mt-3 text-4xl md:text-6xl font-light">
                My{" "}
                <span className="font-serif italic text-[#D5C6A1]">
                  Account.
                </span>
              </h1>

              <p className="mt-4 text-sm text-white/45">
                Manage your profile and keep everything in one place.
              </p>
            </div>

            <button
              onClick={onLogout}
              className="flex items-center justify-center gap-3 border border-white/15 px-6 py-3.5 text-[10px] uppercase tracking-[0.2em] text-white/65 hover:border-[#D5C6A1] hover:text-[#D5C6A1] transition-all duration-300"
            >
              <LogOut size={15} />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      {/* ==================== ACCOUNT CONTENT ==================== */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16">
        <div className="grid lg:grid-cols-[300px_1fr] gap-8 lg:gap-12">
          {/* ==================== PROFILE SIDEBAR ==================== */}
          <aside>
            <div className="border border-white/10 bg-[#101010] p-7">
              {/* Profile Avatar */}
              <div className="w-20 h-20 flex items-center justify-center border border-[#D5C6A1]/40 bg-[#D5C6A1]/10 rounded-full">
                <span className="text-3xl font-serif text-[#D5C6A1]">
                  {avatarLetter}
                </span>
              </div>

              <h2 className="mt-6 text-xl font-light break-words">
                {userName}
              </h2>

              <p className="mt-2 text-xs text-white/40 break-all">
                {userEmail}
              </p>

              <div className="flex items-center gap-2 mt-6 pt-5 border-t border-white/10">
                <span className="w-2 h-2 rounded-full bg-green-500" />

                <span className="text-[9px] uppercase tracking-[0.2em] text-white/45">
                  Active Account
                </span>
              </div>
            </div>

            {/* Sidebar Navigation */}
            <div className="border border-white/10 mt-4 p-3">
              <p className="px-4 py-3 text-[9px] uppercase tracking-[0.25em] text-white/30">
                Account Menu
              </p>

              <div className="space-y-1">
                <a
                  href="#account-overview"
                  className="flex items-center justify-between px-4 py-3.5 bg-[#D5C6A1]/10 text-[#D5C6A1] text-xs"
                >
                  <span className="flex items-center gap-3">
                    <CircleUserRound size={16} />
                    Account Overview
                  </span>
                  <ChevronRight size={14} />
                </a>

                <a
                  href="#personal-information"
                  className="flex items-center gap-3 px-4 py-3.5 text-xs text-white/50 hover:text-white hover:bg-white/5 transition"
                >
                  <UserRound size={16} />
                  Personal Information
                </a>

                <a
                  href="#security"
                  className="flex items-center gap-3 px-4 py-3.5 text-xs text-white/50 hover:text-white hover:bg-white/5 transition"
                >
                  <ShieldCheck size={16} />
                  Security
                </a>

                <a
                  href="#shopping"
                  className="flex items-center gap-3 px-4 py-3.5 text-xs text-white/50 hover:text-white hover:bg-white/5 transition"
                >
                  <ShoppingBag size={16} />
                  Shopping
                </a>
              </div>

              <div className="border-t border-white/10 mt-3 pt-3">
                <button
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 px-4 py-3.5 text-xs text-red-400/70 hover:text-red-400 hover:bg-red-400/5 transition"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>
          </aside>

          {/* ==================== MAIN CONTENT ==================== */}
          <div className="min-w-0 space-y-8">
            {/* ==================== WELCOME BANNER ==================== */}
            <div
              id="account-overview"
              className="relative overflow-hidden border border-white/10 bg-[#111] p-7 md:p-10"
            >
              <div className="absolute -right-16 -top-20 w-64 h-64 rounded-full border border-[#D5C6A1]/10" />

              <div className="absolute -right-8 -top-12 w-44 h-44 rounded-full border border-[#D5C6A1]/10" />

              <div className="relative z-10 max-w-lg">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D5C6A1]">
                  Welcome Back
                </span>

                <h2 className="mt-5 text-3xl md:text-4xl font-light leading-tight">
                  Hello, {userName.split(" ")[0]}.
                  <br />
                  <span className="font-serif italic text-[#D5C6A1]">
                    Good to have you here.
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-7 text-white/45">
                  Your personal style journey continues here. Explore your
                  account details and manage your Trendora experience.
                </p>
              </div>
            </div>

            {/* ==================== ACCOUNT DETAILS ==================== */}
            <div id="personal-information">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#D5C6A1]">
                    Your Details
                  </span>

                  <h2 className="text-2xl font-light mt-2">
                    Personal Information
                  </h2>
                </div>

                <UserRound size={21} className="text-white/30" />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="border border-white/10 bg-[#101010] p-6">
                  <div className="flex items-center gap-3 text-white/35">
                    <UserRound size={16} />
                    <span className="text-[9px] uppercase tracking-[0.2em]">
                      Full Name
                    </span>
                  </div>

                  <p className="mt-5 text-base font-light break-words">
                    {userName}
                  </p>
                </div>

                {/* Email */}
                <div className="border border-white/10 bg-[#101010] p-6">
                  <div className="flex items-center gap-3 text-white/35">
                    <Mail size={16} />
                    <span className="text-[9px] uppercase tracking-[0.2em]">
                      Email Address
                    </span>
                  </div>

                  <p className="mt-5 text-sm font-light break-all">
                    {userEmail || "Not available"}
                  </p>
                </div>
              </div>
            </div>

            {/* ==================== SECURITY ==================== */}
            <div id="security">
              <div className="mb-5">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#D5C6A1]">
                  Account Protection
                </span>

                <h2 className="text-2xl font-light mt-2">Security & Privacy</h2>
              </div>

              <div className="border border-white/10 bg-[#101010] p-6 md:p-7">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 flex items-center justify-center bg-[#D5C6A1]/10 text-[#D5C6A1]">
                    <ShieldCheck size={21} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium">Password Protection</h3>

                    <p className="mt-2 text-xs leading-6 text-white/40">
                      Your account is protected by the password you created
                      during registration.
                    </p>

                    <p className="mt-4 text-sm tracking-[0.3em] text-white/50">
                      ••••••••••
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ==================== SHOPPING SHORTCUTS ==================== */}
            <div id="shopping">
              <div className="mb-5">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#D5C6A1]">
                  Your Shopping Space
                </span>

                <h2 className="text-2xl font-light mt-2">Quick Access</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Orders */}
                <div className="group border border-white/10 bg-[#101010] p-6 hover:border-[#D5C6A1]/40 transition-all duration-300">
                  <div className="flex justify-between items-start">
                    <div className="w-11 h-11 flex items-center justify-center bg-white/5 text-white/60 group-hover:text-[#D5C6A1] transition">
                      <Package size={20} />
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-white/25 group-hover:text-[#D5C6A1] transition"
                    />
                  </div>

                  <h3 className="mt-6 text-base font-light">My Orders</h3>

                  <p className="mt-2 text-xs leading-6 text-white/40">
                    Keep track of your purchases and order history.
                  </p>
                </div>

                {/* Wishlist */}
                <div className="group border border-white/10 bg-[#101010] p-6 hover:border-[#D5C6A1]/40 transition-all duration-300">
                  <div className="flex justify-between items-start">
                    <div className="w-11 h-11 flex items-center justify-center bg-white/5 text-white/60 group-hover:text-[#D5C6A1] transition">
                      <Heart size={20} />
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-white/25 group-hover:text-[#D5C6A1] transition"
                    />
                  </div>

                  <h3 className="mt-6 text-base font-light">My Wishlist</h3>

                  <p className="mt-2 text-xs leading-6 text-white/40">
                    Keep your favourite pieces together in one place.
                  </p>
                </div>
              </div>
            </div>

            {/* ==================== BOTTOM BRAND MESSAGE ==================== */}
            <div className="border-t border-white/10 pt-8">
              <p className="text-center text-[10px] uppercase tracking-[0.3em] text-white/25">
                TRENDORA — Define Your Own Style.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default UserAccountUI;
