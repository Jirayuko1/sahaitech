import React, { useRef, useEffect, useState } from 'react';

export function ProjectCardMedia({ image, imageAlt, previewVideo, isHovered }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [inView, setInView] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);

  // Detect touch / coarse-pointer devices (mobile & tablets without hover)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const update = () => setIsTouchDevice(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  // Mobile-only IntersectionObserver: auto-play ONLY the card centered in viewport, pause immediately when scrolled past
  useEffect(() => {
    if (!previewVideo || !isTouchDevice || !containerRef.current) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const active = entry.isIntersecting && entry.intersectionRatio >= 0.55;
        setInView(active);
        if (active) setShouldLoad(true);
      },
      {
        threshold: [0, 0.55, 0.85],
        rootMargin: '-10% 0px -10% 0px',
      }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [previewVideo, isTouchDevice]);

  // Desktop: lazy-load video only on first hover so off-hover cards cost 0 KB
  useEffect(() => {
    if (!previewVideo || isTouchDevice) return;
    if (isHovered && !shouldLoad) {
      setShouldLoad(true);
    }
  }, [isHovered, isTouchDevice, previewVideo, shouldLoad]);

  const shouldPlay = Boolean(previewVideo) && (isTouchDevice ? inView : isHovered);

  useEffect(() => {
    const video = videoRef.current;
    if (!previewVideo || !shouldLoad || !video) return;

    if (shouldPlay) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setVideoVisible(true);
          })
          .catch(() => {
            setVideoVisible(false);
          });
      } else {
        setVideoVisible(true);
      }
    } else {
      video.pause();
      if (video.readyState > 0) {
        try {
          video.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata is ready
        }
      }
      setVideoVisible(false);
    }
  }, [shouldPlay, shouldLoad, previewVideo]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/10] rounded-lg bg-[#222222] overflow-hidden border border-white/[0.08]"
    >
      {/* Crisp Base Image (Zero-Flash Poster & Fast First Paint) */}
      <img
        src={image}
        alt={imageAlt}
        width={1376}
        height={768}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />

      {/* Lazy-Loaded MP4 Layer: Mounted Only On First Hover (Desktop) or Viewport Center (Mobile) */}
      {previewVideo && shouldLoad && (
        <video
          ref={videoRef}
          src={previewVideo}
          poster={image}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          onCanPlay={() => {
            if (shouldPlay && videoRef.current?.paused) {
              videoRef.current.muted = true;
              videoRef.current
                .play()
                .then(() => setVideoVisible(true))
                .catch(() => {});
            }
          }}
          className={`pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-200 ${
            videoVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
