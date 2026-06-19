import React from 'react';

const ContentSection = () => {
  return (
    <section className="py-20 bg-white text-gray-800">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Live Sports Section */}
        <div className="flex flex-col lg:flex-row gap-12 mb-20 items-center">
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
              Live Sports & Mobile Betting Only At <span className="text-[#f5b211]">GO EXCHANGE</span>
            </h2>
            <div className="w-20 h-1 bg-[#f5b211] rounded-full"></div>
            <p className="text-gray-600 text-lg leading-relaxed">
              Experience unmatched gaming with a user-friendly platform tailored for all your betting needs. We provide you the best interface to enjoy online sports betting in real time.
            </p>
            <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-[#f5b211] shadow-sm">
              <h3 className="text-xl font-bold mb-2 text-gray-900 flex items-center gap-2">
                <i className="fas fa-headset text-[#f5b211]"></i> 24/7 Customer Support
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Our dedicated support team is available around the clock. Reach out to us via live chat or WhatsApp anytime.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-gradient-to-br from-gray-900 to-black border border-gray-800 flex items-center justify-center group">
              {/* Abstract Mobile App Mockup */}
              <div className="w-1/2 h-4/5 border-[8px] border-gray-800 rounded-[2rem] bg-gray-900 relative overflow-hidden shadow-2xl transform group-hover:scale-105 transition-transform duration-700">
                {/* Phone Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-4 bg-gray-800 rounded-b-xl z-10"></div>
                {/* App Header */}
                <div className="w-full h-12 bg-[#f5b211] flex items-center px-4">
                  <span className="text-black font-black text-xs tracking-widest">GO EXCH</span>
                </div>
                {/* App Content */}
                <div className="p-4 space-y-3">
                  <div className="w-full h-24 bg-gray-800 rounded-lg animate-pulse"></div>
                  <div className="flex gap-2">
                    <div className="w-1/2 h-16 bg-blue-900/50 rounded-lg"></div>
                    <div className="w-1/2 h-16 bg-red-900/50 rounded-lg"></div>
                  </div>
                  <div className="w-full h-8 bg-gray-800 rounded-md"></div>
                  <div className="w-full h-8 bg-gray-800 rounded-md"></div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-6 left-6 pointer-events-none">
                <span className="bg-[#f5b211] text-black font-bold px-3 py-1 rounded text-sm uppercase tracking-wide shadow-lg">Mobile Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Experience Banner */}
        <div className="w-full bg-gradient-to-r from-gray-900 via-[#1a1f2e] to-black rounded-3xl overflow-hidden mb-24 relative flex items-center justify-center p-12 lg:p-20 shadow-2xl border border-gray-800 group">
            <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500" style={{ backgroundImage: 'radial-gradient(#f5b211 1.5px, transparent 1.5px)', backgroundSize: '30px 30px' }}></div>
            <div className="absolute -left-20 top-10 w-40 h-40 bg-[#f5b211] rounded-full mix-blend-overlay filter blur-[50px] opacity-30 animate-pulse"></div>
            <div className="absolute -right-20 bottom-10 w-40 h-40 bg-blue-500 rounded-full mix-blend-overlay filter blur-[50px] opacity-30 animate-pulse delay-1000"></div>
            
            <h2 className="relative z-10 text-white text-3xl md:text-5xl font-black text-center uppercase tracking-widest leading-tight drop-shadow-lg">
              Providing you the <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5b211] to-yellow-300 drop-shadow-none">BEST EXPERIENCE</span> <br/> from the BEST
            </h2>
        </div>

        {/* Info Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Get Your Exchange ID to Start Winning Big</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Welcome to GO EXCHANGE, the premier destination for online casino and sports betting. We offer a seamless and secure environment.
            </p>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-[#f5b211] text-black rounded-full w-5 h-5 flex items-center justify-center font-bold text-xs">✓</div>
                <span>100% secure and encrypted platform ensuring your data and transactions are safe.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-[#f5b211] text-black rounded-full w-5 h-5 flex items-center justify-center font-bold text-xs">✓</div>
                <span>Instant deposits and lightning-fast withdrawals via UPI & Bank.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-[#f5b211] text-black rounded-full w-5 h-5 flex items-center justify-center font-bold text-xs">✓</div>
                <span>Wide variety of markets and best odds in the industry.</span>
              </li>
            </ul>
          </div>

          {/* Feature Table */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="bg-gray-900 text-white py-4 px-6">
              <h3 className="font-bold text-xl">Platform Details</h3>
            </div>
            <table className="w-full border-collapse text-left">
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold text-gray-900 w-2/5">Registration</td>
                  <td className="p-4 text-gray-600">Quick and Free</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold text-gray-900">Currency</td>
                  <td className="p-4 text-gray-600">Indian Rupees (INR)</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold text-gray-900">Payment</td>
                  <td className="p-4 text-gray-600">UPI, Paytm, PhonePe</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold text-gray-900">Min Deposit</td>
                  <td className="p-4 text-gray-600 text-[#f5b211] font-bold">₹500</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold text-gray-900">Support</td>
                  <td className="p-4 text-gray-600">24/7 WhatsApp</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="w-full bg-gradient-to-r from-[#f5b211] to-yellow-500 rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden group">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white opacity-10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-black opacity-10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          
          <h2 className="text-black text-3xl md:text-5xl font-black mb-4 drop-shadow-sm relative z-10">What are you waiting for?</h2>
          <p className="text-gray-900 text-lg md:text-xl mb-8 font-medium relative z-10 max-w-2xl mx-auto">
            Join the best online betting platform today and claim your 100% welcome bonus instantly!
          </p>
          <button className="relative z-10 bg-gray-900 hover:bg-black text-white font-black px-10 py-4 rounded-full text-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            GET GO EXCHANGE ID NOW
          </button>
        </div>

      </div>
    </section>
  );
};

export default ContentSection;
