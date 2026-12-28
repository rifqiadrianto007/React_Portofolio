import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// The featured film: tilts up into place when its slide opens, plays while on screen, glows with its own colors.
export const PromoFilm = ({ src, poster, label, active }) => {
    const box = useRef(null);
    const glow = useRef(null);
    const [paused, setPaused] = useState(prefersStill);

    useEffect(() => {
        const video = box.current.querySelector("video");
        if (!active || paused) return video.pause();
        const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()), { threshold: 0.3 });
        observer.observe(box.current);
        return () => { observer.disconnect(); video.pause(); };
    }, [active, paused]);

    // Written straight to the style so playback never re-renders React.
    const onTimeUpdate = (e) => {
        const { currentTime, duration } = e.currentTarget;
        if (duration) box.current.style.setProperty("--progress", currentTime / duration);
        // The glow is a tiny copy of the frame: blurred this much, a second video would only cost download and decoding.
        glow.current.getContext("2d").drawImage(e.currentTarget, 0, 0, 32, 18);
    };

    return (
        <figure className="film" ref={box}>
            <canvas className="film__glow" ref={glow} width="32" height="18" style={{ background: `center / cover url(${poster})` }} aria-hidden="true" />
            <video className="film__screen" src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} onTimeUpdate={onTimeUpdate} />
            <button type="button" className="film__toggle" aria-label={paused ? "Play film" : "Pause film"} onClick={() => setPaused(!paused)}>
                {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </button>
        </figure>
    );
};
