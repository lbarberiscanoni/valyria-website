"use client";

import { useRef, useState } from "react";

export default function Walkthrough({ name, poster, src }) {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  async function play() {
    try {
      await video.current.play();
      video.current.focus();
    } catch {
      video.current.focus();
    }
  }

  return (
    <div className="walkthrough">
      <video ref={video} aria-label={name + " walkthrough"} className="block w-full h-auto"
        width={1280} height={720} controls playsInline preload="none" poster={poster} src={src} tabIndex={0}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}>
        <a href={src}>Download {name} walkthrough</a>
      </video>
      {!playing && (
        <button type="button" className="media-play" aria-label={"Play " + name + " walkthrough"} onClick={play}>
          <span aria-hidden="true">▶</span>
        </button>
      )}
    </div>
  );
}
