"use client";

import { useId } from "react";

const POSE_CONFIG = {
  happy: {
    eyeType: "open",
    mouth: "M 42 57 Q 50 64 58 57",
    leftArm: "M 27 72 Q 16 62 19 52",
    rightArm: "M 73 72 Q 84 62 81 52",
    extra: null,
  },
  thinking: {
    eyeType: "lookUp",
    mouth: "M 44 59 Q 50 58 56 59",
    leftArm: "M 27 72 Q 20 82 26 88",
    rightArm: "M 73 72 Q 67 60 58 60",
    extra: "thought",
  },
  confused: {
    eyeType: "uneven",
    mouth: "M 43 60 Q 47 57 50 60 Q 53 63 57 60",
    leftArm: "M 27 72 Q 15 68 18 58",
    rightArm: "M 73 72 Q 85 78 82 88",
    extra: "question",
  },
  facepalm: {
    eyeType: "closed",
    mouth: "M 43 60 L 57 60",
    leftArm: "M 27 72 Q 20 84 28 89",
    rightArm: "M 73 72 Q 66 52 54 44",
    extra: "palm",
  },
  "thumbs-up": {
    eyeType: "happy",
    mouth: "M 41 56 Q 50 65 59 56",
    leftArm: "M 27 72 Q 20 83 26 88",
    rightArm: "M 73 72 Q 86 66 85 52",
    extra: "thumb",
  },
  celebrating: {
    eyeType: "happy",
    mouth: "M 41 55 Q 50 66 59 55 Z",
    leftArm: "M 27 70 Q 12 54 17 40",
    rightArm: "M 73 70 Q 88 54 83 40",
    extra: "sparkles",
  },
  sleeping: {
    eyeType: "sleep",
    mouth: "M 47 59 A 3 3 0 1 0 53 59 A 3 3 0 1 0 47 59",
    leftArm: "M 27 75 Q 22 85 28 90",
    rightArm: "M 73 75 Q 78 85 72 90",
    extra: "zzz",
  },
  pointing: {
    eyeType: "open",
    mouth: "M 42 57 Q 50 63 58 57",
    leftArm: "M 27 72 Q 19 82 26 88",
    rightArm: "M 73 72 Q 88 66 93 60",
    extra: "pointer",
  },
};

export function ZepMascot({
  pose = "happy",
  size = 96,
  animate = true,
  className = "",
  label = "Zep, the Zepra Tech robot mascot",
}) {
  const uid = useId();
  const cfg = POSE_CONFIG[pose] || POSE_CONFIG.happy;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      className={`${animate ? "zep-float" : ""} shrink-0 select-none ${className}`}
    >
      <defs>
        <linearGradient id={`zepHead-${uid}`} x1="20" y1="22" x2="80" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`zepBody-${uid}`} x1="30" y1="68" x2="70" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>

      {/* Antenna + Z Lightning Bolt */}
      <line x1="50" y1="24" x2="50" y2="14" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M 45 4 L 56 4 L 46 11 L 56 11 L 47 17"
        stroke="#38bdf8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Rounded-square Head */}
      <rect
        x="23"
        y="24"
        width="54"
        height="44"
        rx="14"
        fill={`url(#zepHead-${uid})`}
        stroke="#38bdf8"
        strokeWidth="2.5"
      />
      {/* Ear Nodes */}
      <rect x="17" y="40" width="6" height="12" rx="3" fill="#2563eb" />
      <rect x="77" y="40" width="6" height="12" rx="3" fill="#2563eb" />

      {/* Face Screen */}
      <rect x="29" y="31" width="42" height="31" rx="9" fill="#070f24" />

      {/* Eyes */}
      {cfg.eyeType === "open" && (
        <>
          <circle cx="40" cy="44" r="5.5" fill="#f8fafc" />
          <circle cx="60" cy="44" r="5.5" fill="#f8fafc" />
          <circle cx="41.5" cy="44" r="2.5" fill="#0284c7" />
          <circle cx="61.5" cy="44" r="2.5" fill="#0284c7" />
        </>
      )}
      {cfg.eyeType === "lookUp" && (
        <>
          <circle cx="40" cy="44" r="5.5" fill="#f8fafc" />
          <circle cx="60" cy="44" r="5.5" fill="#f8fafc" />
          <circle cx="41" cy="41.5" r="2.5" fill="#0284c7" />
          <circle cx="61" cy="41.5" r="2.5" fill="#0284c7" />
        </>
      )}
      {cfg.eyeType === "uneven" && (
        <>
          <circle cx="40" cy="44" r="6" fill="#f8fafc" />
          <circle cx="60" cy="44" r="4" fill="#f8fafc" />
          <circle cx="40" cy="44" r="2.4" fill="#0284c7" />
          <circle cx="60" cy="44" r="1.8" fill="#0284c7" />
        </>
      )}
      {cfg.eyeType === "happy" && (
        <>
          <path d="M 35 45 Q 40 39 45 45" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M 55 45 Q 60 39 65 45" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
      )}
      {(cfg.eyeType === "closed" || cfg.eyeType === "sleep") && (
        <>
          <path d="M 35 45 Q 40 48 45 45" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M 55 45 Q 60 48 65 45" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Mouth */}
      <path
        d={cfg.mouth}
        stroke="#38bdf8"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={pose === "celebrating" ? "#38bdf8" : "none"}
      />

      {/* Simple Body */}
      <rect
        x="31"
        y="70"
        width="38"
        height="24"
        rx="10"
        fill={`url(#zepBody-${uid})`}
        stroke="#60a5fa"
        strokeWidth="2"
      />
      {/* Chest Z badge */}
      <path
        d="M 46 78 L 54 78 L 46 86 L 54 86"
        stroke="#f8fafc"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Arms */}
      <path d={cfg.leftArm} stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d={cfg.rightArm} stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" fill="none" />

      {/* Feet */}
      <rect x="37" y="94" width="9" height="6" rx="3" fill="#0f172a" />
      <rect x="54" y="94" width="9" height="6" rx="3" fill="#0f172a" />

      {/* Pose Extras */}
      {cfg.extra === "thought" && (
        <g fill="#38bdf8">
          <circle cx="80" cy="24" r="2.2" />
          <circle cx="86" cy="18" r="3.4" />
        </g>
      )}
      {cfg.extra === "question" && (
        <text x="80" y="25" fill="#f59e0b" fontSize="16" fontWeight="900">?</text>
      )}
      {cfg.extra === "palm" && (
        <circle cx="53" cy="43" r="6" fill="#60a5fa" stroke="#0f172a" strokeWidth="1.5" />
      )}
      {cfg.extra === "thumb" && (
        <path d="M 85 52 L 85 45" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
      )}
      {cfg.extra === "pointer" && (
        <circle cx="94" cy="59" r="3.5" fill="#38bdf8" />
      )}
      {cfg.extra === "sparkles" && (
        <g fill="#fbbf24">
          <circle cx="15" cy="30" r="2.5" />
          <circle cx="86" cy="28" r="2.5" />
          <circle cx="20" cy="18" r="1.8" />
          <circle cx="80" cy="16" r="1.8" />
        </g>
      )}
      {cfg.extra === "zzz" && (
        <g fill="#60a5fa" fontWeight="800">
          <text x="76" y="26" fontSize="9">z</text>
          <text x="83" y="18" fontSize="12">Z</text>
        </g>
      )}
    </svg>
  );
}
