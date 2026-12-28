import { useRef, useState } from "react";

// Shows the still first. The browser's own controls appear once it plays.
export default function DemoVideo({ src, poster, name }) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    videoRef.current.play().catch(() => {});
    videoRef.current.focus();
  };

  return (
    <div className="demo-video">
      <video
        ref={videoRef}
        src={src}
        poster={poster || undefined}
        aria-label={`Demo video of ${name}`}
        controls={started}
        tabIndex={started ? 0 : -1}
        muted
        loop
        playsInline
        preload="none"
      />
      {!started && (
        <button className="demo-play" onClick={play} aria-label={`Play the demo of ${name}`}>
          <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
            <path d="M16 10C24 14 32 19 38 24C31 30 24 34 16 38C15 29 15 19 16 10Z" />
          </svg>
        </button>
      )}
    </div>
  );
}
