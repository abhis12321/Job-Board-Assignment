import Link from "next/link";
import React from "react";

export default function ErrorPage({ message }) {
  return (
    <div className="flex gap-6 flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800 px-4">
      <h1 className="text-3xl font-semibold">No Data Found</h1>
      <p className="text-gray-600 text-center">
        Sorry, we couldn&apos;t find any data for this page.
      </p>
      {message && (
        <p className="text-2xl font-semibold text-gray-500 text-center">
          {message}
        </p>
      )}
      <Link
        href="/home"
        className="text-white bg-gray-800 hover:bg-gray-700 px-5 py-2 rounded-lg transition-all duration-200"
      >
        Go Back to Home
      </Link>
    </div>
  );
}
