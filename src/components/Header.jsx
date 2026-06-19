import React from 'react';

const Header = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-50 p-6">
      <div className="container mx-auto">
        {/* Logo Section */}
        <div className="inline-block mt-2">
          <div className="flex flex-col items-center">
            <div className="font-black text-6xl tracking-tighter leading-none mb-1 flex items-center">
              <span className="text-white drop-shadow-md">G</span>
              <span className="text-white drop-shadow-md">O</span>
            </div>
            <div className="bg-[#f5b211] text-black font-black text-sm tracking-[0.4em] px-3 py-1 w-full text-center uppercase shadow-md rounded-sm">
              Exchange
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
