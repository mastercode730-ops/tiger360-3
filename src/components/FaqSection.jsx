import React, { useState } from 'react';

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const faqs = [
    {
      question: "Why Should I Choose GO EXCHANGE for Betting on Cricket or Other Sports?",
      answer: "GO EXCHANGE is a trusted name, following all regulatory compliances and providing you the freedom of playing and placing bets against real players with great odds. You get instant solutions for any query through our 24/7 support."
    },
    {
      question: "Is It Necessary to Create a Betting Account or Sign-up?",
      answer: "Yes, you need to create an account to get a secure betting ID. This protects your personal details and secures all your transactions and winnings."
    },
    {
      question: "What Is the Easiest Way to Register an ID?",
      answer: "Simply click on the WhatsApp link or 'Get ID' button, provide basic details, and you will receive your credentials instantly. The process takes less than a minute."
    },
    {
      question: "Can I Withdraw the Bonuses and Rewards?",
      answer: "Bonuses and rewards cannot be withdrawn directly. They are credited to your account to be used for betting on sports or playing casino games, giving you more chances to win real money."
    },
    {
      question: "How to Recover Password or Reset if Required?",
      answer: "Click on the forgot password link on the login panel, or contact our 24/7 customer support via WhatsApp to get your password reset securely."
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 max-w-4xl relative">
        {/* Background decorative blobs */}
        <div className="absolute top-0 left-10 w-32 h-32 bg-[#f5b211] rounded-full mix-blend-overlay filter blur-[60px] opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-0 right-10 w-32 h-32 bg-blue-500 rounded-full mix-blend-overlay filter blur-[60px] opacity-20 pointer-events-none"></div>

        <div className="text-center mb-14 relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-20 h-1.5 bg-[#f5b211] mx-auto mt-6 rounded-full"></div>
        </div>
        
        <div className="space-y-4 relative z-10">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-gray-800 rounded-xl overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'bg-gray-800 shadow-2xl scale-[1.02] border-gray-700' : 'bg-black/50 hover:bg-gray-800/80 hover:border-gray-700'
              }`}
            >
              <button 
                className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
                onClick={() => toggleAccordion(index)}
              >
                <span className={`font-bold text-base sm:text-lg pr-4 transition-colors ${
                  openIndex === index ? 'text-[#f5b211]' : 'text-gray-200'
                }`}>
                  {faq.question}
                </span>
                <span className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
                  openIndex === index ? 'bg-[#f5b211] text-black' : 'bg-gray-800 text-[#f5b211]'
                }`}>
                  <i className={`fas fa-chevron-down transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}></i>
                </span>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 pt-2 text-gray-400 text-base leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
