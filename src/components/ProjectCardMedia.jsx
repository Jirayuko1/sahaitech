import React, { useRef, useEffect, useState } from 'react';

export function ProjectCardMedia({ image, imageAlt, previewVideo, isHovered }) {
  const videoRef = useRef(null);
  const [videoVisible, setVideoVisible] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!previewVideo || !video) return;

    if (isHovered) {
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
          // Ignore seek errors if metadata is not ready yet
        }
      }
      setVideoVisible(false);
    }
  }, [isHovered, previewVideo]);

  return (
    <div className="relative w-full aspect-[16/10] rounded-lg bg-[#222222] overflow-hidden border border-white/[0.08]">
      {/* Crisp Base Image (Zero-Flash Poster & Mobile Fallback) */}
      <img
        src={image}
        alt={imageAlt}
        width={1376}
        height={768}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />

      {/* Hover-to-Play MP4 Layer (Pauses & Resets to Frame 0 on Mouse Leave) */}
      {previewVideo && (
        <video
          ref={videoRef}
          src={previewVideo}
          poster={image}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-200 ${
            videoVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
