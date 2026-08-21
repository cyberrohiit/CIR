import React, { useRef, useEffect } from 'react';

export default function BackgroundVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.log('Background video autoplay fallback:', err);
      });
    }
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
      {/* Background Video - High Opacity & Brightness */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-85 filter brightness-110 contrast-120 scale-105"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_051048_5ef213b5-26db-4da8-b604-7ef823760b6b.mp4"
          type="video/mp4"
        />
      </video>

      {/* Cyber Gradient Overlay - Light & Translucent */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060a14]/25 via-[#060a14]/15 to-[#060a14]/30" />
    </div>
  );
}
