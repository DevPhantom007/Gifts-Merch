import React from "react";

function Header() {
  return (
    <header className="w-full px-8 py-6 bg-gradient-to-r from-[#9796F0] to-[#FBC7D4]">
      <div className="flex justify-between items-center max-w-[1400px] mx-auto">
        <h1 className="text-[#272525] text-4xl font-bold">GIFTS & MERCH</h1>

        <div className="flex items-center gap-6">
          <div className="bg-[#1FAB8A] rounded-full px-6 py-2">
            <span className="text-white">+380 630 130 103</span>
          </div>

          <div className="flex gap-2 text-white">
            <button>RU</button>
            <span>/</span>
            <button>ENG</button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
