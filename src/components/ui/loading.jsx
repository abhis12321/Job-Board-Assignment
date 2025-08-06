import React from "react";

export default function LoadingPage({ message = "Please wait" }) {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="w-fit h-fit flex gap-6 flex-col items-center justify-center text-center">
        {/* Ripple Pulse Loader */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full bg-blue-400 opacity-75 animate-ping"></div>
          <div className="absolute inset-0 rounded-full bg-blue-500"></div>
        </div>

        {/* Bouncing Dots */}
        <div className="flex space-x-2 mt-1">
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce [animation-delay:0.1s]"></div>
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
        </div>

        {/* Message */}
        <h2 className="text-xl font-medium text-gray-700 tracking-wide">
          Loading {message}...
        </h2>
      </div>
    </div>
  );
}
