import React from "react";

export default function LoginForm({
  username,
  setUsername,
  password,
  setPassword,
  errorMessage,
  handleLogin,
}: {
  username: string;
  setUsername: any;
  password: string;
  setPassword: any;
  errorMessage: string;
  handleLogin: any;
}) {
  return (
    <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-xl">
      {/* Header */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Welcome back
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Please enter your details to sign in.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}
        className="space-y-5"
      >
        {/* Username Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Username
          </label>
          <input
            type="text"
            placeholder="Enter your username"
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            name="username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
            }}
          />
        </div>

        {/* Password Input */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-semibold text-gray-700">
              Password
            </label>
            <a
              href="#"
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 transition-colors"
            >
              Forgot password?
            </a>
          </div>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            name="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>

        {/* Remember Me Checkbox */}
        <div className="flex items-center">
          <input
            id="remember-me"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label
            htmlFor="remember-me"
            className="ml-2 text-sm text-gray-600 select-none"
          >
            Remember me for 30 days
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all"
        >
          Sign In
        </button>
      </form>

      {errorMessage && (
        <p
          className="text-sm font-semibold text-red-500   
  mt-1"
        >
          {errorMessage}
        </p>
      )}

      {/* Footer Registration Link */}
      <p className="mt-6 text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <a
          href="#"
          className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors"
        >
          Sign up
        </a>
      </p>
    </div>
  );
}
