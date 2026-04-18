import React, { useState } from "react";
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const [entered, setEntered] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const handleEnter = () => {
    setFadeOut(true);
    setTimeout(() => {
      setEntered(true);
    }, 900);
  };

  return (
    <>
      {/* INTRO SCREEN */}
      {!entered && (
        <div
          className={`fixed inset-0 flex items-center justify-center z-50 overflow-hidden bg-black transition-opacity duration-700 ${
            fadeOut ? "opacity-0" : "opacity-100"
          }`}
        >

<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,black_100%)]"></div>
          {/* Web animation */}
          <div className="web-lines pointer-events-none">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* Red glow */}
          <div className="absolute w-[600px] h-[600px] bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>

          {/* Content */}
          <div className="text-center text-white z-10">

            <h1 className="text-4xl font-bold tracking-[0.3em] mb-6 text-red-500">
              SPIDER PROTOCOL
            </h1>

            <p className="text-gray-400 text-sm mb-2">
              INITIALIZING SYSTEM...
            </p>

            <p className="text-red-400 font-mono mb-6">
              &gt; ACCESS READY
            </p>

            <button
              onClick={handleEnter}
              className="border border-red-500 px-8 py-3 uppercase tracking-widest hover:bg-red-500 hover:text-black transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,0,0,0.7)]"
            >
              ENTER SYSTEM
            </button>

          </div>
        </div>
      )}

      {/* MAIN WEBSITE (UNCHANGED) */}
      {entered && (
        <>
          <Navbar />
          <Hero />
          <About />
          <Projects />
          <Contact />
        </>
      )}
    </>
  );
}

export default App;