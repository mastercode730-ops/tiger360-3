import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import GamesGrid from './components/GamesGrid';
import ContentSection from './components/ContentSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-black flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <GamesGrid />
        <ContentSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
