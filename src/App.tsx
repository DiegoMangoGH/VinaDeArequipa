import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Devotional from './components/Devotional';
import LiveStream from './components/LiveStream';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Devotional />
      <LiveStream />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;