"use client";

import { useRef, useState } from "react";

export default function NadaswaramToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
      return;
    }

    audio.volume = 0.32;
    try {
      await audio.play();
      setPlaying(true);
      setUnavailable(false);
    } catch {
      setPlaying(false);
      setUnavailable(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/nadaswaram-ambience.mp3" preload="none" loop />
      <button
        type="button"
        className="nadaswaram-control"
        onClick={togglePlayback}
        aria-pressed={playing}
        aria-label={playing ? "Pause nadaswaram ambience" : "Play nadaswaram ambience"}
        title={playing ? "Pause nadaswaram" : "Play nadaswaram"}
      >
        <span aria-hidden="true">{playing ? "Ⅱ" : "♫"}</span>
        {playing ? "PAUSE NADASWARAM" : "PLAY NADASWARAM"}
      </button>
      <span className="nadaswaram-status" aria-live="polite">{unavailable ? "Nadaswaram audio could not be played." : ""}</span>
    </>
  );
}
