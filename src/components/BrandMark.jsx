import React from 'react';

export function BrandMark({ size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        rx="8.25"
        fill="#121418"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.25"
      />
      <path
        d="M10.5 12.25C10.5 11.2835 11.2835 10.5 12.25 10.5H20.5V14.25H14.5V16.125H23.75C24.7165 16.125 25.5 16.9085 25.5 17.875V23.75C25.5 24.7165 24.7165 25.5 23.75 25.5H12.25C11.2835 25.5 10.5 24.7165 10.5 23.75V21.75H21.5V19.875H12.25C11.2835 19.875 10.5 19.0915 10.5 18.125V12.25Z"
        fill="#F7F8F8"
      />
      <rect x="22.25" y="10.5" width="3.25" height="3.75" rx="1" fill="#F7F8F8" fillOpacity="0.45" />
    </svg>
  );
}
