"use client";

import Image from "next/image";
import { useState } from "react";

const SCREEN_COUNT = 8;

export default function JachaoGallery() {
  const [frame, setFrame] = useState(1);
  const move = (direction: number) =>
    setFrame(
      (current) =>
        ((current - 1 + direction + SCREEN_COUNT) % SCREEN_COUNT) + 1,
    );

  return (
    <div className="jachao-media">
      <div className="device-stage">
        <span className="device-back" aria-hidden="true">
          <Image
            src="/jachao-ss/ss4.webp"
            alt=""
            width={738}
            height={1600}
            unoptimized
          />
        </span>
        <div className="device">
          <Image
            id="gallery-image"
            src={`/jachao-ss/ss${frame}.webp`}
            alt={`Jachao app screenshot ${frame} of ${SCREEN_COUNT}`}
            width={738}
            height={1600}
            unoptimized
          />
        </div>
      </div>
      <div className="gallery-controls">
        <button
          type="button"
          aria-label="Previous screenshot"
          onClick={() => move(-1)}
        >
          ‹
        </button>
        <div>
          <span id="gallery-count" aria-live="polite">
            {String(frame).padStart(2, "0")} / 08
          </span>
          <span className="gallery-label">Product screenshots</span>
        </div>
        <button
          type="button"
          aria-label="Next screenshot"
          onClick={() => move(1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
