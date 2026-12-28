import { useRef, useState } from "react";

// Every promo video lives here, named after its project's image: public/projects/videos/<name>.mp4
// Keep them at 720p, 30 fps, no audio (1-2 MB): ffmpeg -i in.mp4 -an -vf fps=30,scale=1280:720 -c:v libx264 -crf 26 -pix_fmt yuv420p -movflags +faststart <name>.mp4
export const filmSrc = (name) => `/projects/videos/${name}.mp4`;

// Plays on hover, pauses on leave. A missing file makes play() reject, so the card just stays as it is.
// Mouse events, not pointer events: a tap on a phone then plays until the visitor taps elsewhere.
export const useHoverFilm = () => {
    const ref = useRef(null);
    const [playing, setPlaying] = useState(false);
    return {
        playing,
        play: () => ref.current.play().catch(() => {}),
        stop: () => ref.current.pause(),
        videoProps: {
            ref,
            muted: true,
            loop: true,
            playsInline: true,
            preload: "none",
            "aria-hidden": true,
            onPlaying: () => setPlaying(true),
            onPause: () => setPlaying(false),
        },
    };
};
