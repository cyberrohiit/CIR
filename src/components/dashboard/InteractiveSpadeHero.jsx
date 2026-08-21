import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Custom useTypewriter React hook
function useTypewriter(text, speed = 40, startDelay = 500) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);

    const startTimer = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayed(text.slice(0, index + 1));
          index++;
        } else {
          setDone(true);
          clearInterval(interval);
        }
      }, speed);

      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(startTimer);
  }, [text, speed, startDelay]);

  return { displayed, done };
}

export default function InteractiveSpadeHero() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  // Directional mouse offsets: deltaX (-1 to +1), deltaY (-1 to +1)
  const [dirOffset, setDirOffset] = useState({ deltaX: 0, deltaY: 0, percentX: 50, percentY: 50 });

  // Typewriter text: "Welcome to CyberShield"
  const { displayed, done } = useTypewriter("Welcome to CyberShield", 45, 500);

  // 4-Directional Head Tracking (Left, Right, Up, Down) on Mouse Movement
  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Normalized deltas ranging from -1.0 (far left/top) to +1.0 (far right/bottom)
      const deltaX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width / 2)));
      const deltaY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height / 2)));

      const percentX = Math.round(((deltaX + 1) / 2) * 100);
      const percentY = Math.round(((deltaY + 1) / 2) * 100);

      setDirOffset({ deltaX, deltaY, percentX, percentY });

      // Horizontal Video Frame Scrubbing (Head Turns Left/Right)
      if (video.duration && !isNaN(video.duration)) {
        try {
          const scrubProgress = (deltaX + 1) / 2;
          video.currentTime = scrubProgress * video.duration;
        } catch (err) {}
      }
    };

    const handleTouchMove = (e) => {
      if (!e.touches[0]) return;
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = Math.max(-1, Math.min(1, (e.touches[0].clientX - centerX) / (rect.width / 2)));
      const deltaY = Math.max(-1, Math.min(1, (e.touches[0].clientY - centerY) / (rect.height / 2)));

      setDirOffset({
        deltaX,
        deltaY,
        percentX: Math.round(((deltaX + 1) / 2) * 100),
        percentY: Math.round(((deltaY + 1) / 2) * 100)
      });

      if (video.duration && !isNaN(video.duration)) {
        try {
          video.currentTime = ((deltaX + 1) / 2) * video.duration;
        } catch (err) {}
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  const handleLoadedData = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-3xl overflow-hidden my-2 border border-cyan-500/40 bg-slate-950 text-white font-sans antialiased shadow-2xl flex flex-col justify-between min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] group select-none"
    >
      
      {/* 100% Visible Background Video Component with 4-Directional Head & Camera Tracking */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none w-full h-full bg-slate-950">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          onLoadedData={handleLoadedData}
          onLoadedMetadata={handleLoadedData}
          style={{
            transform: `perspective(1000px) rotateY(${dirOffset.deltaX * 18}deg) rotateX(${-dirOffset.deltaY * 18}deg) scale(1.1) translate(${dirOffset.deltaX * 24}px, ${dirOffset.deltaY * 24}px)`,
            transition: 'transform 0.12s cubic-bezier(0.1, 0.5, 0.1, 1)'
          }}
          className="w-full h-full object-cover object-[center_top] opacity-100 filter brightness-105 contrast-105"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260601_110537_3a579fa0-7bbc-4d94-9d25-0e816c7840f5.mp4"
            type="video/mp4"
          />
        </video>

        {/* Soft Glass Overlay for readable text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060a14]/90 via-[#060a14]/65 to-transparent pointer-events-none" />
      </div>

      {/* Content Layout Container with Synchronized Directional Tilt */}
      <div
        style={{
          transform: `perspective(1000px) rotateY(${dirOffset.deltaX * 8}deg) rotateX(${-dirOffset.deltaY * 8}deg) translate(${dirOffset.deltaX * 16}px, ${dirOffset.deltaY * 16}px)`,
          transition: 'transform 0.12s cubic-bezier(0.1, 0.5, 0.1, 1)'
        }}
        className="relative z-10 w-full h-full p-6 sm:p-10 md:p-14 flex flex-col justify-center max-w-7xl mx-auto flex-1 pointer-events-none"
      >
        
        <div className="pointer-events-auto">
          {/* Typewriter Headline: "Welcome to CyberShield" */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-normal tracking-tight text-white leading-[1.08] mb-4 select-none w-full whitespace-pre-wrap font-heading drop-shadow-lg">
              {displayed}
              {!done && (
                <span className="inline-block w-[3px] h-[1.1em] bg-cyan-400 align-middle ml-[2px] animate-blink" />
              )}
            </h1>
          </motion.div>

          {/* Subtitle: "The frontline defense against digital threats." */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-base sm:text-xl md:text-2xl text-cyan-300 font-mono font-medium leading-relaxed max-w-2xl drop-shadow-md">
              The frontline defense against digital threats.
            </p>
          </motion.div>

          {/* Real-time 4-Directional Head Tracking Badge */}
          <div className="mt-8 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/50 backdrop-blur-md text-cyan-300 text-xs font-mono shadow-lg shadow-cyan-500/15">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            <span>
              Directional Head Tracking: {dirOffset.deltaX < -0.2 ? '◄ LEFT' : dirOffset.deltaX > 0.2 ? 'RIGHT ►' : 'CENTER'} | {dirOffset.deltaY < -0.2 ? '▲ UP' : dirOffset.deltaY > 0.2 ? 'DOWN ▼' : 'CENTER'} ({dirOffset.percentX}%, {dirOffset.percentY}%)
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
