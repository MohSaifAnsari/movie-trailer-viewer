import React, { useState } from "react";

function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() === "") return;
    onSearch(query);
    setQuery("");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex flex-col md:flex-row items-center justify-between shadow-md sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-red-500 mb-3 md:mb-0">
        🎬 Movie Trailer Viewer
      </h1>

      {/* Search bar */}
      <form
        onSubmit={handleSubmit}
        className="flex w-full md:w-auto border border-gray-700 rounded-lg overflow-hidden"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie..."
          className="px-4 py-2 w-full md:w-64 text-black outline-none"
        />
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 px-4 py-2 text-white"
        >
          🔍
        </button>
      </form>
    </nav>
  );
}

export default Navbar;
