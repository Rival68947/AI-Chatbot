import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { Sparkles, History, Mic, Image, Moon, Sun, FileText, ArrowRight, Shield, Zap, Terminal, Globe, Cpu } from 'lucide-react';

const LandingPage = () => {
  const { user } = useContext(AuthContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleStartChat = () => {
    if (user) {
      navigate('/chat');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-[#060202] text-white flex flex-col font-sans relative overflow-hidden">
      
      {/* Cyber Grid Overlay background */}
      <div className="cyber-grid-overlay" />

      {/* Futuristic scanner beam */}
      <div className="scanner-line" />

      {/* Corner glows */}
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-radial-gradient from-brandRed-500/[0.08] to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-radial-gradient from-brandRed-600/[0.04] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-brandRed-500 rounded-xl shadow-lg shadow-brandRed-500/25 flex items-center justify-center animate-pulse">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-brandRed-400">
              BUILDHUB AI
            </span>
            <span className="text-[8px] font-bold text-slate-500 tracking-widest uppercase -mt-1">
              SYSTEM PORTAL v2.5
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-slate-900 bg-slate-950/40 text-slate-400 hover:text-brandRed-400 hover:border-brandRed-500/30 transition-all duration-200"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-brandRed-400" /> : <Moon className="w-4 h-4" />}
          </button>
          
          {user ? (
            <Link
              to="/chat"
              className="btn-glass-red btn-glass-red-sm text-xs uppercase tracking-wider"
            >
              Start Session
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-slate-400 hover:text-white font-bold transition-colors text-xs uppercase tracking-wider"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="btn-glass-red btn-glass-red-sm text-xs uppercase tracking-wider"
              >
                Initialize
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Main Content: Split Cinematic Workspace Layout */}
      <main className="flex-grow flex items-center justify-center px-6 py-12 z-15 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Left Section (5 columns): Sci-fi glass console text panel */}
          <div className="lg:col-span-5 space-y-8 text-left z-20">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brandRed-500/10 border border-brandRed-500/20 text-brandRed-400 text-xs font-bold tracking-wider uppercase">
              <Terminal className="w-3.5 h-3.5" /> Core Status: Operational
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
                Next-Gen <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-brandRed-400 to-brandRed-600">
                  Cognitive Interface
                </span>
              </h1>
              <p className="text-slate-400 text-sm md:text-base max-w-lg leading-relaxed">
                Connect your workflow to the Gemini-powered analytics engine. Secure, high-speed document processing, spatial audio commands, and visual synth.
              </p>
            </div>

            {/* Micro-Dashboard list stats */}
            <div className="p-5 rounded-2xl bg-[#0d0708]/60 border border-brandRed-500/15 max-w-md space-y-3.5 shadow-xl backdrop-blur-md">
              <div className="flex items-center justify-between text-xs border-b border-slate-900 pb-2">
                <span className="text-slate-500 font-bold tracking-wider uppercase">Feature</span>
                <span className="text-slate-500 font-bold tracking-wider uppercase">Status</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white flex items-center gap-2"><Globe className="w-3.5 h-3.5 text-brandRed-500" /> Multimodal Engine</span>
                <span className="text-brandRed-400 font-bold">100% Active</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white flex items-center gap-2"><Cpu className="w-3.5 h-3.5 text-brandRed-500" /> Voice Processing</span>
                <span className="text-brandRed-400 font-bold">Online</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white flex items-center gap-2"><Image className="w-3.5 h-3.5 text-brandRed-500" /> AI Image Synthesizer</span>
                <span className="text-brandRed-400 font-bold">Stable</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-5">
              <div className="btn-glass-red-wrapper">
                <button
                  onClick={handleStartChat}
                  className="btn-glass-red uppercase tracking-widest text-xs"
                >
                  Access Terminal <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Section (7 columns): Interactive Orbital Red Core Visual */}
          <div className="lg:col-span-7 flex justify-center items-center relative w-full h-[400px] md:h-[500px]">
            {/* Immersive portal background grid */}
            <div className="absolute w-[360px] h-[360px] rounded-full border border-brandRed-500/10 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center shadow-[inset_0_0_30px_rgba(229,62,62,0.05)]">
              {/* Star dust rings */}
              <div className="absolute w-[300px] h-[300px] rounded-full border border-dashed border-brandRed-500/5 animate-spin-slow"></div>
              <div className="absolute w-[240px] h-[240px] rounded-full border border-dotted border-brandRed-500/10 animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
            </div>

            {/* Glowing red and white visual system core */}
            <div className="relative w-44 h-44 flex items-center justify-center animate-float">
              {/* Outer massive red cloud */}
              <div className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-brandRed-500 via-rose-500 to-brandRed-600 blur-3xl opacity-20 animate-pulse-slow"></div>
              
              {/* Energy field border ring */}
              <div className="absolute w-36 h-36 rounded-full border border-brandRed-500/20 bg-gradient-to-tr from-brandRed-500/5 to-transparent animate-spin-slow"></div>
              
              {/* Clockwise Orbit Particle 1 (White Star) */}
              <div className="absolute animate-orbit-cw-1 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_#fff]"></div>
              
              {/* Counter-Clockwise Orbit Particle 2 (Red Dust) */}
              <div className="absolute animate-orbit-ccw-1 w-2 h-2 rounded-full bg-brandRed-400 shadow-[0_0_8px_#ef4444]"></div>

              {/* Clockwise Orbit Particle 3 (Deep Crimson Node) */}
              <div className="absolute animate-orbit-cw-2 w-3.5 h-3.5 rounded-full bg-brandRed-600 shadow-[0_0_15px_#e53e3e]"></div>

              {/* The Core fusion sphere */}
              <div className="absolute w-24 h-24 bg-gradient-to-br from-white via-brandRed-500 to-brandRed-600 orb-sphere opacity-90 shadow-2xl"></div>
              
              {/* Core gloss overlay */}
              <div className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-60 pointer-events-none"></div>
              <div className="absolute w-24 h-24 rounded-full bg-white/[0.04] backdrop-blur-[1px] border border-white/10 shadow-inner"></div>
            </div>

            {/* Sci-fi scanner targets around the core */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-brandRed-500/5 rounded-full pointer-events-none animate-ping" style={{ animationDuration: '6s' }} />
            
            {/* Micro-dashboard panels floating in absolute space */}
            <div className="absolute top-8 left-12 p-3 rounded-xl bg-slate-950/60 border border-slate-900 text-[9px] font-mono tracking-widest text-slate-500 hidden md:block">
              SYS.TEMP: 38.2°C <br />
              SYS.FREQ: 4.88 GHz
            </div>

            <div className="absolute bottom-8 right-12 p-3 rounded-xl bg-slate-950/60 border border-slate-900 text-[9px] font-mono tracking-widest text-slate-500 hidden md:block text-right">
              LATENCY: 14ms <br />
              DATALINK: CONNECTED
            </div>
          </div>

        </div>
      </main>

      {/* Feature Section Cards */}
      <section className="max-w-7xl mx-auto w-full px-6 pb-20 grid grid-cols-1 md:grid-cols-3 gap-6 z-10">
        <div className="p-6 rounded-2xl bg-[#0d0708]/40 border border-slate-900 hover:border-brandRed-500/25 hover:scale-[1.02] transition-all duration-300 shadow-lg backdrop-blur-sm">
          <div className="w-10 h-10 rounded-xl bg-brandRed-500/10 border border-brandRed-500/20 flex items-center justify-center text-brandRed-500 mb-4">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Multimodal Uploads</h3>
          <p className="text-slate-500 text-xs leading-relaxed font-medium">
            Upload PDFs, image structures, or system logs. The AI reads content and answers contextual queries.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#0d0708]/40 border border-slate-900 hover:border-brandRed-500/25 hover:scale-[1.02] transition-all duration-300 shadow-lg backdrop-blur-sm">
          <div className="w-10 h-10 rounded-xl bg-brandRed-500/10 border border-brandRed-500/20 flex items-center justify-center text-brandRed-500 mb-4">
            <Mic className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Aural Sync</h3>
          <p className="text-slate-500 text-xs leading-relaxed font-medium">
            High-precision voice recognition captures spoken queries, responding with high-quality synthesized speech.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#0d0708]/40 border border-slate-900 hover:border-brandRed-500/25 hover:scale-[1.02] transition-all duration-300 shadow-lg backdrop-blur-sm">
          <div className="w-10 h-10 rounded-xl bg-brandRed-500/10 border border-brandRed-500/20 flex items-center justify-center text-brandRed-500 mb-4">
            <Shield className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">System Security</h3>
          <p className="text-slate-500 text-xs leading-relaxed font-medium">
            Equipped with session JWT authorization, encryption layers, request helmet, and structured CORS blockers.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full text-center py-6 text-[10px] font-bold tracking-widest text-slate-700 z-10 border-t border-slate-900 bg-slate-950/40 uppercase mt-auto">
        &copy; {new Date().getFullYear()} BuildHub AI // Security authorization required. React & Gemini Engine.
      </footer>
    </div>
  );
};

export default LandingPage;
