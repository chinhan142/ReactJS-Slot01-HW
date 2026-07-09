import React from "react";

export default function WelcomeBanner({
  isLoggedIn,
  setIsLoggedIn,
}: {
  isLoggedIn: boolean;
  setIsLoggedIn: any;
}) {
  return (
    <div className="max-w-3xl mx-auto p-6">
      {isLoggedIn ? (
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-white shadow-lg">
            {/* Decorative background shapes */}
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-black/20 blur-2xl"></div>

            <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              {/* Content */}
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                  Welcome back, Developer! 👋
                </h1>
                <p className="mt-2 max-w-xl text-sm font-medium text-indigo-100/90 md:text-base">
                  Great to see you again. You have 4 active projects and 2
                  pending code reviews waiting for your attention today.
                </p>
              </div>

              {/* Action Button */}
              <div className="shrink-0">
                <button className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-600 shadow-md transition-all duration-200 hover:bg-indigo-50 hover:scale-105 active:scale-95">
                  View Dashboard
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              onClick={() => setIsLoggedIn(false)}
              className="text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-md mx-auto py-12">
          <button
            type="button"
            className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all cursor-pointer"
            onClick={() => {
              setIsLoggedIn(true);
            }}
          >
            Sign In
          </button>
        </div>
      )}
    </div>
  );
}
