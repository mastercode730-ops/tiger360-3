import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black border-t-4 border-[#f5b211] pt-16 pb-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gray-900 rounded-full mix-blend-screen filter blur-[80px] opacity-50 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo Column */}
          <div className="col-span-1 md:col-span-2 pr-8">
            <div className="inline-block mb-6">
              <div className="flex flex-col items-start">
                <div className="font-black text-5xl tracking-tighter leading-none mb-1 flex items-center">
                  <span className="text-white drop-shadow-md">G</span>
                  <span className="text-white drop-shadow-md">O</span>
                </div>
                <div className="bg-[#f5b211] text-black font-black text-xs tracking-[0.4em] px-2 py-0.5 w-full text-center uppercase rounded-sm">
                  Exchange
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              The premium platform for online casino games and sports betting in India. Get instant ID, play with confidence, and experience the thrill of winning big.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#f5b211] hover:text-black transition-all duration-300">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#f5b211] hover:text-black transition-all duration-300">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#f5b211] hover:text-black transition-all duration-300">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#f5b211] hover:text-black transition-all duration-300">
                <i className="fab fa-telegram-plane"></i>
              </a>
            </div>
          </div>
          
          {/* Links Column */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-[#f5b211] rounded-full"></div> Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#f5b211] transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> Home</a></li>
              <li><a href="#" className="hover:text-[#f5b211] transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> About Us</a></li>
              <li><a href="#" className="hover:text-[#f5b211] transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> Casino Games</a></li>
              <li><a href="#" className="hover:text-[#f5b211] transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> Sports Betting</a></li>
            </ul>
          </div>
          
          {/* Support Column */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-[#f5b211] rounded-full"></div> Support
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#f5b211] transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> Contact Us</a></li>
              <li><a href="#" className="hover:text-[#f5b211] transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> FAQ</a></li>
              <li><a href="#" className="hover:text-[#f5b211] transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#f5b211] transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i> Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 font-medium">
            &copy; {new Date().getFullYear()} GO EXCHANGE. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <span>Secure & Encrypted Platform</span>
            <i className="fas fa-shield-alt text-green-500 ml-1"></i>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
