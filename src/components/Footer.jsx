import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-800 text-center text-gray-300 py-6 mt-10 border-t border-gray-700">
      <p className="text-sm">
        🎬 <span className="text-red-500 font-semibold">Movie Trailer Viewer</span> — Made with ❤️ by Saif Ansari
      </p>
      <p className="text-xs mt-2 text-gray-500">
        © {new Date().getFullYear()} All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
