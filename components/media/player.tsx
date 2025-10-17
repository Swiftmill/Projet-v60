'use client';

import Hls from 'hls.js';
import { useEffect, useRef, useState } from 'react';
import { secondsToTimecode } from '@/lib/utils';

interface PlayerProps {
  manifestUrl: string;
  subtitles?: { label: string; language: string; url: string }[];
  resumePosition?: number;
  mediaId?: string;
  episodeId?: string;
}

export function MediaPlayer({ manifestUrl, subtitles = [], resumePosition = 0, mediaId, episodeId }: PlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentTime, setCurrentTime] = useState(resumePosition);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(manifestUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.currentTime = resumePosition;
        video.play();
      });
      return () => hls.destroy();
    }

    video.src = manifestUrl;
    video.currentTime = resumePosition;
  }, [manifestUrl, resumePosition]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handler = () => setCurrentTime(video.currentTime);
    video.addEventListener('timeupdate', handler);
    return () => video.removeEventListener('timeupdate', handler);
  }, []);

  useEffect(() => {
    if (!mediaId && !episodeId) return;
    const interval = setInterval(async () => {
      const video = videoRef.current;
      if (!video) return;
      try {
        await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mediaId, episodeId, positionSeconds: Math.floor(video.currentTime) })
        });
      } catch (error) {
        console.error('Progress update failed', error);
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [mediaId, episodeId]);

  useEffect(() => {
    if (!mediaId && !episodeId) return;
    return () => {
      const video = videoRef.current;
      if (!video) return;
      if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
        const data = JSON.stringify({ mediaId, episodeId, positionSeconds: Math.floor(video.currentTime) });
        const blob = new Blob([data], { type: 'application/json' });
        navigator.sendBeacon('/api/progress', blob);
      }
    };
  }, [mediaId, episodeId]);

  return (
    <div className="space-y-3">
      <video
        ref={videoRef}
        controls
        className="aspect-video w-full rounded-xl bg-black"
        controlsList="nodownload"
        preload="metadata"
        crossOrigin="anonymous"
      >
        {subtitles.map((track, index) => (
          <track
            key={track.url}
            kind="subtitles"
            src={track.url}
            label={track.label}
            srcLang={track.language}
            default={index === 0}
          />
        ))}
      </video>
      <p className="text-xs text-foreground/60">Position actuelle : {secondsToTimecode(currentTime)}</p>
    </div>
  );
}
