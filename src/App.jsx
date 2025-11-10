import React from "react";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Navbar */}
      

      {/* Main Content */}
      <main className="flex-grow">
        <Home />
      </main>

     
      <Footer />
    </div>
  );
}

export default App;
