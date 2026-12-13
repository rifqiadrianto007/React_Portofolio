import { useEffect, useRef, useState } from "react";

const VIEWS = [
    { id: "cashier", label: "Cashier", caption: "Pick a product, set the weight, take cash or QRIS." },
    { id: "reports", label: "Reports", caption: "Revenue, spending and profit, on the owner's phone." },
    { id: "receipt", label: "Receipt", caption: "Prints to a 58 mm thermal printer over Bluetooth." },
];

const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

// A slab is one screen on a stack of flat copies; the stack is what gives the device its thickness.
const Slab = ({ name, src, alt, width, height }) => (
    <div className={`slab slab--${name}`}>
        {Array.from({ length: 9 }, (_, i) => (
            <i key={i} className="slab__layer" style={{ "--i": i }} />
        ))}
        <div className="slab__face">
            <img src={src} alt={alt} width={width} height={height} loading="lazy" draggable={false} />
        </div>
    </div>
);

// The receipt is cut into strips, each hinged on the one above, so the paper curls.
const STRIPS = 7;
const Paper = ({ strip = 0 }) => (
    <div className="paper__strip" style={{ "--strip": strip }}>
        {strip < STRIPS - 1 && <Paper strip={strip + 1} />}
    </div>
);

export const ProductStage = () => {
    const [view, setView] = useState("rest"); // "rest" lies flat until the stage scrolls into view
    const stage = useRef(null);
    const drag = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                setView("cashier");
                observer.disconnect();
            },
            { threshold: 0.35 },
        );
        observer.observe(stage.current);
        return () => observer.disconnect();
    }, []);

    // Written straight to the style so dragging never re-renders React.
    const turn = (x, y) => {
        stage.current.style.setProperty("--turn-x", `${x}deg`);
        stage.current.style.setProperty("--turn-y", `${y}deg`);
    };

    const onPointerDown = (e) => {
        drag.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
        stage.current.dataset.dragging = "";
    };
    const onPointerMove = (e) => {
        if (!drag.current) return;
        turn(clamp((drag.current.y - e.clientY) * 0.15, 24), clamp((e.clientX - drag.current.x) * 0.25, 60));
    };
    const release = () => {
        drag.current = null;
        delete stage.current.dataset.dragging;
        turn(0, 0);
    };

    const active = VIEWS.find((v) => v.id === view) ?? VIEWS[0];

    return (
        <div className="stage3d" ref={stage} data-view={view}>
            <div
                className="stage3d__viewport"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={release}
                onPointerCancel={release}
            >
                <div className="stage3d__scene">
                    <Slab
                        name="tablet"
                        src="/projects/pos/tablet.webp"
                        alt="POS Bawang cashier screen: a grid of onion and garlic varieties beside the customer's cart"
                        width={1280}
                        height={889}
                    />
                    <Slab
                        name="phone"
                        src="/projects/pos/phone.webp"
                        alt="POS Bawang report screen on a phone, listing revenue, spending and profit"
                        width={480}
                        height={1039}
                    />
                    <div className="paper" role="img" aria-label="Printed receipt listing three items and their total">
                        <Paper />
                    </div>
                </div>
            </div>

            <div className="stage3d__controls">
                <div className="ds-tabs__list" role="group" aria-label="Show">
                    {VIEWS.map((v) => (
                        <button
                            key={v.id}
                            type="button"
                            className="ds-tabs__tab"
                            aria-pressed={v.id === active.id}
                            onClick={() => setView(v.id)}>
                            {v.label}
                        </button>
                    ))}
                </div>
                <p aria-live="polite">{active.caption}</p>
                <p className="ds-t-fine pf-muted">Drag to turn it. Screens show sample data.</p>
            </div>
        </div>
    );
};
