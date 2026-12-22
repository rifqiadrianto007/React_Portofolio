import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// The featured film: tilts up into place when its slide opens, plays while on screen, glows with its own colors.
export const PromoFilm = ({ src, poster, label, active }) => {
    const box = useRef(null);
    const [paused, setPaused] = useState(false);

    // Read after mount: the prerendered HTML can't know the visitor's motion setting.
    useEffect(() => setPaused(prefersStill()), []);

    useEffect(() => {
        const videos = box.current.querySelectorAll("video");
        const playAll = () => videos.forEach((v) => v.play().catch(() => {}));
        const pauseAll = () => videos.forEach((v) => v.pause());
        if (!active || paused) return pauseAll();
        const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? playAll() : pauseAll()), { threshold: 0.3 });
        observer.observe(box.current);
        return () => { observer.disconnect(); pauseAll(); };
    }, [active, paused]);

    // Written straight to the style so playback never re-renders React.
    const onTimeUpdate = (e) => {
        const { currentTime, duration } = e.currentTarget;
        if (duration) box.current.style.setProperty("--progress", currentTime / duration);
    };

    return (
        <figure className="film" ref={box}>
            <video className="film__glow" src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />
            <video className="film__screen" src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} onTimeUpdate={onTimeUpdate} />
            <button type="button" className="film__toggle" aria-label={paused ? "Play film" : "Pause film"} onClick={() => setPaused(!paused)}>
                {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </button>
        </figure>
    );
};
