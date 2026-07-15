import React from "react";
// import { Search } from "lucide-react";

const Topbar = () => {
  return (
    <header className="bg-[#071225] h-[70px] flex items-center">
      <div className="max-w-7xl mx-auto w-full px-8 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-10"
          />
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-white text-[14px] font-medium">
          <a href="#" className="hover:text-blue-400 duration-200">
            Platform
          </a>

          <a href="#" className="hover:text-blue-400 duration-200">
            Solutions
          </a>

          <a href="#" className="hover:text-blue-400 duration-200">
            Industries
          </a>

          <a href="#" className="hover:text-blue-400 duration-200">
            Technology
          </a>

          <a href="#" className="hover:text-blue-400 duration-200">
            Partners
          </a>

          <a href="#" className="hover:text-blue-400 duration-200">
            Investors
          </a>

          <a href="#" className="hover:text-blue-400 duration-200">
            Resources
          </a>

          <a href="#" className="hover:text-blue-400 duration-200">
            About
          </a>

          <a href="#" className="hover:text-blue-400 duration-200">
            Contact
          </a>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-6">

          {/* <Search
            size={20}
            className="text-white cursor-pointer hover:text-blue-400"
          /> */}

          <button className="bg-[#3B5BFF] hover:bg-[#2848f0] text-white px-6 py-3 rounded-md text-sm font-semibold transition">
            Request a Demo
          </button>

        </div>

      </div>
    </header>
  );
};

export default Topbar;