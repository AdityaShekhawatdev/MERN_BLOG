import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handelChange = (e) => {
    const { name: fieldName, value } = e.target;
    if (fieldName === "name") setName(value);
    if (fieldName === "email") setEmail(value);
    if (fieldName === "password") setPassword(value);
  };

  const handelSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/signup", { name, email, password });
      navigate("/login");
    } catch (error) {
      console.log(
        "Signup error:",
        err.response?.status,
        err.response?.data || err.message,
      );
      setError(
        error.response?.data?.message || "Signup failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-neutral-950 text-neutral-100 flex items-center justify-center px-4 py-10 overflow-hidden">
      <div className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-white-[0.04] blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-white-[0.04] blur-3xl animate-pulse" />
      <div className="relative z-10 w-full max-w-4xl bg-neutral-900/90 backdrop-blur-md border border-neutral-800/90 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xl opacity-0 animate-[fadeUp_0.55s_ease-out_forwards]">
        <div className="order-2 md:order-1 p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-7">
            <span className="inline-block text-xs font-medium uppercase tracking-widest text-neutral-400 mb-2">
              Account Access
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Sign up
            </h2>
            <p className="text-sm text-neutral-400 mt-1.5">
              Enter your name, email and password to continue.
            </p>
          </div>
          {error && (
            <div className="mb-4 rounded-lg bg-red-950/60 border border-red-800/70 px-3.5 py-2.5 text-sm text-red-300">
              {error}
            </div>
          )}
          <form onSubmit={handelSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="name"
                className="text-sm font-medium text-neutral-300"
              >
                name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={handelChange}
                placeholder="John Doe"
                className="h-11 w-full rounded-xl bg-neutral-950/90 border border-neutral-800 px-3.5 text-sm text-white placeholder:text-neutral-500 outline-none transition-all duration-200 focus:border-neutral-400 focus:ring-2 focus:ring-white/10"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-sm font-medium text-neutral-300"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={handelChange}
                placeholder="example@gmail.com"
                className="h-11 w-full rounded-xl bg-neutral-950/90 border border-neutral-800 px-3.5 text-sm text-white placeholder:text-neutral-500 outline-none transition-all duration-200 focus:border-neutral-400 focus:ring-2 focus:ring-white/10"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-sm font-medium text-neutral-300"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={password}
                placeholder="••••••••"
                onChange={handelChange}
                className="h-11 w-full rounded-xl bg-neutral-950/90 border border-neutral-800 px-3.5 text-sm text-white placeholder:text-neutral-500 outline-none transition-all duration-200 focus:border-neutral-400 focus:ring-2 focus:ring-white/10"
              />
            </div>
            <button
              type="submit"
              className="group mt-2 h-11 w-full rounded-xl bg-white text-neutral-950 font-medium text-sm flex items-center justify-center gap-2 transition-all duration-200 hover:bg-neutral-200 active:scale-[0.99] cursor-pointer"
              disabled={loading}
            >
              <span>{loading ? "Creating account..." : "Sign up"}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </button>
          </form>
          <p className="mt-6 text-sm text-neutral-400">
            have an account?{" "}
            <a
              href="/signin"
              className="text-white font-medium underline underline-offset-4 decoration-neutral-600 hover:decoration-white transition"
            >
              Sign in
            </a>
          </p>
        </div>
        <div className="order-1 md:order-2 p-8 sm:p-10 bg-neutral-950/70 border-b md:border-b-0 md:border-l border-neutral-800/90 flex flex-col justify-center gap-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs uppercase tracking-widest text-neutral-400">
              Minimalist Blog Studio
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
            Welcome
          </h1>
          <p className="text-base text-neutral-200 font-normal">
            Sign up to write
          </p>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Log in to publish your stories and engage with posts. Clean space,
            focused writing, zero clutter.
          </p>
          <div className="mt-2 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs text-neutral-500">
            <span>Fast • Clean • Minimal</span>
            <span>MERN Stack</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
