import React from 'react';

const GamesGrid = () => {
  const games = [
    { name: '32 Cards', color: 'from-emerald-400 to-emerald-700', icon: '🃏' },
    { name: 'Amar Akbar Anthony', color: 'from-purple-400 to-purple-800', icon: '🎬' },
    { name: 'Andar Bahar', color: 'from-[#f5b211] to-orange-600', icon: '🎴' },
    { name: 'Baccarat', color: 'from-red-400 to-red-800', icon: '🎲' },
    { name: 'Bollywood Casino', color: 'from-pink-400 to-rose-700', icon: '💃' },
    { name: 'Roulette', color: 'from-blue-400 to-blue-800', icon: '🎡' },
    { name: 'Cricket', color: 'from-[#f5b211] to-yellow-700', icon: '🏏' },
    { name: 'Dragon Tiger', color: 'from-orange-400 to-red-700', icon: '🐉' },
    { name: 'Football', color: 'from-blue-500 to-indigo-900', icon: '⚽' },
    { name: 'Indian Casino', color: 'from-red-500 to-red-900', icon: '🕌' },
    { name: '7 Up Down', color: 'from-green-500 to-emerald-900', icon: '🎰' },
    { name: 'Lucky 7', color: 'from-rose-400 to-rose-800', icon: '🍀' },
    { name: 'Poker', color: 'from-purple-500 to-indigo-800', icon: '♠️' },
    { name: 'Queen Race', color: 'from-teal-400 to-teal-800', icon: '👑' },
    { name: 'Teen Patti', color: 'from-[#f5b211] to-orange-700', icon: '♦️' },
    { name: 'Tennis', color: 'from-yellow-400 to-green-600', icon: '🎾' }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Yellow Banner Button */}
        <div className="flex justify-center mb-14 relative z-10 -mt-24">
          <button className="bg-gradient-to-r from-[#f5b211] to-yellow-500 text-black font-extrabold px-10 py-4 rounded-full text-xl shadow-[0_10px_40px_rgba(245,178,17,0.5)] hover:shadow-[0_15px_50px_rgba(245,178,17,0.7)] hover:-translate-y-1 transition-all duration-300 border-4 border-white animate-pulse">
            Get Your ID WITH 100% BONUS - CLICK HERE
          </button>
        </div>

        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            Popular Games & Sports
          </h2>
          <div className="w-24 h-1.5 bg-[#f5b211] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {games.map((game, index) => (
            <div 
              key={index} 
              className={`relative overflow-hidden rounded-2xl aspect-[4/3] bg-gradient-to-br ${game.color} shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer border border-white/20`}
            >
              <div className="absolute inset-0 bg-black opacity-10 group-hover:opacity-0 transition-opacity duration-300"></div>
              
              {/* Glass reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-x-full group-hover:translate-x-full"></div>
              
              {/* Icon */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-5xl group-hover:scale-125 transition-transform duration-300 drop-shadow-lg opacity-80 group-hover:opacity-100">
                {game.icon}
              </div>
              
              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-bold text-sm sm:text-base leading-tight drop-shadow-md text-center">
                  {game.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamesGrid;
