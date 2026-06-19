import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden min-h-[600px] flex items-center justify-center pt-24 bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=2800&auto=format&fit=crop" 
          alt="Sports Background" 
          className="w-full h-full object-cover object-top opacity-80"
        />
      </div>

      <div className="container mx-auto px-4 relative z-20 flex justify-center lg:justify-end py-12">
        {/* Login Box */}
        <div className="bg-[#141b29]/95 backdrop-blur-md rounded-xl p-8 w-full max-w-md shadow-2xl border border-gray-700/50 mt-12 lg:mr-16">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <input 
                type="text" 
                placeholder="User Name" 
                className="w-full px-4 py-3 bg-white text-black border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f5b211] font-medium"
              />
            </div>
            <div>
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full px-4 py-3 bg-white text-black border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f5b211] font-medium"
              />
            </div>
            
            {/* The login button themed to match the rest of the site's accent */}
            <button className="w-full px-6 py-3 bg-[#f5b211] hover:bg-yellow-500 text-black font-extrabold rounded shadow-lg transition-colors text-lg tracking-wide uppercase">
              LOGIN
            </button>
            
            <button className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded shadow-lg transition-colors text-sm uppercase">
              LOGIN PROBLEM? CONTACT SUPPORT HERE
            </button>

            <div className="text-center pt-5 border-t border-gray-700/50 space-y-3 mt-5">
              <p className="text-gray-300 text-sm">
                Not registered? <a href="#" className="text-[#f5b211] hover:text-yellow-400 hover:underline font-bold transition-colors">Create an account</a>
              </p>
              <p>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Forgot Password</a>
              </p>
              <div className="text-xs text-gray-500 mt-4 leading-tight">
                This site is protected by reCAPTCHA and the <br/>
                <a href="#" className="underline hover:text-gray-400 transition-colors">Google Privacy Policy</a> and <a href="#" className="underline hover:text-gray-400 transition-colors">Terms of Service</a> apply.
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
