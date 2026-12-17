"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/app/lib/analytics";

interface ExerciseClipProps {
  title: string;
  src: string;
  section: string;
  poster: string;
}

const REPLAY_DELAY_MS = 1000;

// Only one clip loops at a time: starting another stops the previous one,
// including during its 1s gap between replays.
let stopActiveClip: (() => void) | null = null;

export default function ExerciseClip({ title, src, section, poster }: ExerciseClipProps) {
  // Only the first play counts; resuming after a pause is not a new view.
  const reported = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const stop = useRef(() => {});
  stop.current = () => {
    clearTimer();
    videoRef.current?.pause();
  };
  const handle = useRef(() => stop.current()).current;

  useEffect(() => {
    return () => {
      clearTimer();
      if (stopActiveClip === handle) stopActiveClip = null;
    };
  }, [handle]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      controls
      playsInline
      preload="metadata"
      aria-label={title}
      onPause={clearTimer}
      onEnded={() => {
        // A user pause fires `pause` only, never `ended`, so reaching here means
        // the clip finished on its own: replay after a short gap.
        clearTimer();
        timer.current = setTimeout(() => {
          timer.current = null;
          void videoRef.current?.play().catch(() => {});
        }, REPLAY_DELAY_MS);
      }}
      onPlay={() => {
        clearTimer();
        if (stopActiveClip && stopActiveClip !== handle) stopActiveClip();
        stopActiveClip = handle;
        if (reported.current) return;
        reported.current = true;
        trackEvent("video_play", { video_title: title, section });
      }}
      className="w-full h-full border-0 rounded-t-xl"
    />
  );
}
