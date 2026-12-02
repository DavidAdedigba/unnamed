"use client";

import { useRef } from "react";

// Everything is drawn in the coordinate space of the reference image.
const W = 1480;
const H = 960;
const SCREEN = { x: 425, y: 350, w: 620, h: 415, r: 85 };

type RetroTvProps = {
  src: string;
  poster?: string;
  className?: string;
  autoPlay?: boolean; // browsers only allow autoplay when muted
  muted?: boolean;
  loop?: boolean;
};

export default function RetroTv({
  src,
  poster,
  className,
  autoPlay = false,
  muted = false,
  loop = false,
}: RetroTvProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div
      className={`relative ${className ?? ""}`}
      style={{ aspectRatio: `${W} / ${H}` }}
    >
      {/* Layer 1: TV body */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tv-wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e09a3c" />
            <stop offset="0.5" stopColor="#c27421" />
            <stop offset="1" stopColor="#9c5513" />
          </linearGradient>
          <linearGradient id="tv-wood-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b86b1d" />
            <stop offset="1" stopColor="#80430f" />
          </linearGradient>
          <linearGradient id="tv-wood-side" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="0.08" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.92" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="tv-bezel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4d514b" />
            <stop offset="1" stopColor="#262824" />
          </linearGradient>
          <linearGradient id="tv-bezel-edge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef0ee" />
            <stop offset="1" stopColor="#7d817d" />
          </linearGradient>
          <linearGradient id="tv-ring" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e08a2a" />
            <stop offset="1" stopColor="#8e4b12" />
          </linearGradient>
          <radialGradient id="tv-screen-off" cx="0.5" cy="0.45" r="0.75">
            <stop offset="0" stopColor="#d5dbd6" />
            <stop offset="1" stopColor="#97a199" />
          </radialGradient>
          <linearGradient id="tv-dome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6a6e68" />
            <stop offset="1" stopColor="#2c2f2b" />
          </linearGradient>
          <radialGradient id="tv-knob" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#f6f6f6" />
            <stop offset="0.5" stopColor="#9a9d9f" />
            <stop offset="1" stopColor="#3a3d3f" />
          </radialGradient>
          <pattern
            id="tv-grille"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <rect width="4" height="4" fill="#454845" />
            <rect width="4" height="2" fill="#a2a8a3" />
          </pattern>
          {/* Horizontal wood grain from stretched noise */}
          <filter id="tv-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.006 0.22"
              numOctaves="3"
              seed="7"
              result="n"
            />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0.22  0 0 0 0 0.1  0 0 0 0 0.02  1.6 0 0 0 -0.55"
              result="g"
            />
            <feComposite in="g" in2="SourceGraphic" operator="in" />
          </filter>
          <filter id="tv-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow
              dx="0"
              dy="14"
              stdDeviation="14"
              floodColor="#000"
              floodOpacity="0.28"
            />
          </filter>
        </defs>

        {/* Antennas */}
        <g strokeLinecap="round" fill="none">
          {/* left */}
          <line x1="380" y1="26" x2="705" y2="226" stroke="#6f7679" strokeWidth="6" />
          <line x1="380" y1="24" x2="705" y2="224" stroke="#f1f3f4" strokeWidth="2" />
          <line x1="559" y1="136" x2="705" y2="226" stroke="#7d8487" strokeWidth="9" />
          <line x1="559" y1="133" x2="705" y2="223" stroke="#f1f3f4" strokeWidth="3" />
          <line x1="634" y1="182" x2="705" y2="226" stroke="#c98a3a" strokeWidth="9" />
          <line x1="634" y1="179" x2="705" y2="223" stroke="#f0c585" strokeWidth="3" />
          <line x1="380" y1="26" x2="400" y2="38" stroke="#aeb3b5" strokeWidth="9" />
          {/* right */}
          <line x1="1090" y1="22" x2="775" y2="226" stroke="#6f7679" strokeWidth="6" />
          <line x1="1090" y1="20" x2="775" y2="224" stroke="#f1f3f4" strokeWidth="2" />
          <line x1="917" y1="134" x2="775" y2="226" stroke="#7d8487" strokeWidth="9" />
          <line x1="917" y1="131" x2="775" y2="223" stroke="#f1f3f4" strokeWidth="3" />
          <line x1="844" y1="181" x2="775" y2="226" stroke="#c98a3a" strokeWidth="9" />
          <line x1="844" y1="178" x2="775" y2="223" stroke="#f0c585" strokeWidth="3" />
          <line x1="1090" y1="22" x2="1070" y2="35" stroke="#aeb3b5" strokeWidth="9" />
        </g>

        {/* Antenna dome */}
        <path
          d="M598 270 C600 242 640 226 735 226 C830 226 870 242 872 270 Z"
          fill="url(#tv-dome)"
        />
        <path
          d="M620 248 C650 236 820 236 850 248"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.18"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <g filter="url(#tv-shadow)">
          {/* Base / stand */}
          <rect x="447" y="820" width="578" height="100" rx="10" fill="url(#tv-wood-dark)" />
          <rect x="447" y="820" width="578" height="100" rx="10" fill="#000" filter="url(#tv-grain)" opacity="0.5" />

          {/* Main wood cabinet */}
          <rect x="322" y="268" width="826" height="572" rx="28" fill="url(#tv-wood)" />
          <rect x="322" y="268" width="826" height="572" rx="28" fill="#000" filter="url(#tv-grain)" opacity="0.55" />
          <rect x="322" y="268" width="826" height="572" rx="28" fill="url(#tv-wood-side)" />
          <rect
            x="323"
            y="269"
            width="824"
            height="570"
            rx="27"
            fill="none"
            stroke="#ffd9a0"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
        </g>

        {/* Bezel */}
        <rect x="345" y="295" width="780" height="520" rx="45" fill="url(#tv-bezel)" />
        <rect
          x="346"
          y="296"
          width="778"
          height="518"
          rx="44"
          fill="none"
          stroke="url(#tv-bezel-edge)"
          strokeWidth="2.5"
        />
        <rect x="365" y="312" width="740" height="486" rx="55" fill="#2a2d29" />
        <rect
          x="365"
          y="312"
          width="740"
          height="486"
          rx="55"
          fill="none"
          stroke="#000"
          strokeOpacity="0.5"
          strokeWidth="3"
        />
        <rect x="398" y="330" width="664" height="452" rx="95" fill="#111311" />

        {/* Orange ring around the tube */}
        <rect x="408" y="336" width="654" height="444" rx="100" fill="url(#tv-ring)" />
        <rect x="418" y="345" width="634" height="426" rx="92" fill="#4a2a0c" />

        {/* Screen (powered-off glass, sits behind the video) */}
        <rect
          x={SCREEN.x}
          y={SCREEN.y}
          width={SCREEN.w}
          height={SCREEN.h}
          rx={SCREEN.r}
          fill="url(#tv-screen-off)"
        />

        {/* Base control panel */}
        <rect x="493" y="853" width="92" height="22" rx="2" fill="url(#tv-grille)" stroke="#222" strokeWidth="1.5" />
        <rect x="493" y="885" width="92" height="24" rx="2" fill="url(#tv-grille)" stroke="#222" strokeWidth="1.5" />
        <rect x="887" y="853" width="92" height="22" rx="2" fill="url(#tv-grille)" stroke="#222" strokeWidth="1.5" />
        <rect x="887" y="885" width="92" height="24" rx="2" fill="url(#tv-grille)" stroke="#222" strokeWidth="1.5" />

        {/* Knobs */}
        <g>
          <circle cx="617" cy="872" r="19" fill="#1c1c1c" />
          <circle cx="617" cy="872" r="16" fill="url(#tv-knob)" />
          <circle cx="617" cy="872" r="7" fill="#2b2d2e" />
          <rect x="615.5" y="858" width="3" height="9" rx="1.5" fill="#222" />
        </g>
        <g>
          <circle cx="856" cy="876" r="19" fill="#1c1c1c" />
          <circle cx="856" cy="876" r="16" fill="url(#tv-knob)" />
          <circle cx="856" cy="876" r="7" fill="#2b2d2e" />
          <rect x="854.5" y="862" width="3" height="9" rx="1.5" fill="#222" />
        </g>

        {/* Slider + vent */}
        <rect x="675" y="860" width="125" height="10" rx="5" fill="#d8dbd8" stroke="#555" strokeWidth="1.5" />
        <rect x="745" y="858" width="26" height="14" rx="2" fill="#8d9193" stroke="#444" strokeWidth="1" />
        <path d="M640 893 L835 893 L826 886 L650 886 Z" fill="url(#tv-grille)" stroke="#222" strokeWidth="1.2" />

        {/* Floor shadow */}
        <ellipse cx="735" cy="940" rx="340" ry="12" fill="#000" opacity="0.14" />
      </svg>

      {/* Layer 2: the actual video, clipped to the screen shape */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline
        onClick={togglePlay}
        className="absolute cursor-pointer object-cover"
        style={{
          left: `${(SCREEN.x / W) * 100}%`,
          top: `${(SCREEN.y / H) * 100}%`,
          width: `${(SCREEN.w / W) * 100}%`,
          height: `${(SCREEN.h / H) * 100}%`,
          borderRadius: `${(SCREEN.r / SCREEN.w) * 100}% / ${(SCREEN.r / SCREEN.h) * 100}%`,
        }}
      />

      {/* Layer 3: glass (glare, vignette, scanlines). Clicks pass through. */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="tv-screen-clip">
            <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={SCREEN.r} />
          </clipPath>
          <radialGradient id="tv-vignette" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.55" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.5" />
          </radialGradient>
          <linearGradient id="tv-glare" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <pattern id="tv-scan" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="2" fill="#000" opacity="0.1" />
          </pattern>
        </defs>

        <g clipPath="url(#tv-screen-clip)">
          <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} fill="url(#tv-vignette)" />
          <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} fill="url(#tv-scan)" />
          <ellipse cx="735" cy="395" rx="270" ry="40" fill="url(#tv-glare)" />
          <rect
            x={SCREEN.x}
            y={SCREEN.y}
            width={SCREEN.w}
            height={SCREEN.h}
            rx={SCREEN.r}
            fill="none"
            stroke="#000"
            strokeOpacity="0.45"
            strokeWidth="8"
          />
        </g>
      </svg>
    </div>
  );
}