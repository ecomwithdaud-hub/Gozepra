"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { VIDEO_ASSETS } from "@/lib/assets";
import { ZepMascot } from "@/components/playful/ZepMascot";

const PLAY_EVENT = "zepra-loop-video-play";

export function LoopVideo({
  assetKey,
  src,
  webm,
  poster,
  label = "Animated preview",
  fallbackPose = "happy",
  className = "",
}) {
  const uid = useId();
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const asset = assetKey ? VIDEO_ASSETS[assetKey] : null;
  const mp4Src = src || asset?.mp4;
  const webmSrc = webm || asset?.webm;
  const posterSrc = poster || asset?.poster;
  const hasVideo = asset ? asset.exists : Boolean(mp4Src || webmSrc);

  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [allowAutoplay, setAllowAutoplay] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const saveData = navigator.connection?.saveData === true;
    setAllowAutoplay(!reduced && !saveData);
  }, []);

  useEffect(() => {
    if (!hasVideo || !videoRef.current || !containerRef.current) return;

    const onOtherPlay = (e) => {
      if (e.detail !== uid && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener(PLAY_EVENT, onOtherPlay);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!videoRef.current) return;
        if (entry.isIntersecting && allowAutoplay && !userPaused) {
          window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: uid }));
          videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        } else if (!entry.isIntersecting && !videoRef.current.paused) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
      window.removeEventListener(PLAY_EVENT, onOtherPlay);
    };
  }, [hasVideo, allowAutoplay, userPaused, uid]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      setUserPaused(false);
      window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: uid }));
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  if (!hasVideo) {
    return (
      <div
        ref={containerRef}
        role="img"
        aria-label={label}
        className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-slate-900 bg-gradient-to-br from-[#070f24] via-blue-950 to-slate-900 p-5 text-center text-white shadow-[4px_4px_0px_#0f172a] ${className}`}
      >
        <ZepMascot pose={fallbackPose} size={86} />
        <span className="mt-2 rounded-full border border-cyan-400/30 bg-cyan-950/70 px-3 py-0.5 text-[11px] font-bold text-cyan-200">
          {label}
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl border-2 border-slate-900 bg-slate-950 shadow-[4px_4px_0px_#0f172a] ${className}`}
    >
      <video
        ref={videoRef}
        muted
        playsInline
        loop
        preload="none"
        poster={posterSrc}
        aria-label={label}
        className="h-full w-full object-cover"
      >
        {webmSrc && <source src={webmSrc} type="video/webm" />}
        {mp4Src && <source src={mp4Src} type="video/mp4" />}
      </video>

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? `Pause ${label}` : `Play ${label}`}
        className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-slate-900/80 text-white backdrop-blur-md transition hover:bg-blue-600"
      >
        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}
