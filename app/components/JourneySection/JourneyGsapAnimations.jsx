"use client";
import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Chevron arrow SVG for floating on line + inside dot
const ArrowDown = ({ size = 18, color = "#38bdf8" }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none">
        <path d="M9 3v10M9 13l-4-4M9 13l4-4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function JourneyGsapAnimations({ data }) {
    const sectionRef = useRef(null);
    const lineFillRef = useRef(null);
    // Floating arrows on the line (between dots)
    const floatArrowRefs = useRef([]);
    // Dot circle refs
    const dotRefs = useRef([]);
    // SVG connectors (curved lines)
    const svgConnectorRefs = useRef([]);
    const svgWrapRefs = useRef([]);
    // Cards
    const cardRefs = useRef([]);
    // Icon wraps
    const titleRefs = useRef([]);
    const iconWrapRefs = useRef([]);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const section = sectionRef.current;
            const lineFill = lineFillRef.current;
            const mainScroller = document.getElementById("main");
            
            if (!section || !lineFill) return;

            // Configure ScrollTrigger for custom scroller
            ScrollTrigger.defaults({ 
                scroller: mainScroller || window
            });

            // Initial states
            gsap.set(lineFill, { scaleY: 0, transformOrigin: "top center" });

            floatArrowRefs.current.forEach((a) => {
                if (a) gsap.set(a, { opacity: 0, y: -8 });
            });

            dotRefs.current.forEach((dot) => {
                if (dot) gsap.set(dot, {
                    scale: 0.6,
                    opacity: 0,
                    backgroundColor: "#0a1f30",
                    borderColor: "#1a3a55",
                    boxShadow: "none",
                });
            });

            svgWrapRefs.current.forEach((svg) => {
                if (svg) gsap.set(svg, { opacity: 0 });
            });

            svgConnectorRefs.current.forEach((path) => {
                if (!path) return;
                try {
                    const len = path.getTotalLength();
                    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
                } catch { /* noop */ }
            });

            cardRefs.current.forEach((card) => {
                if (!card) return;
                gsap.set(card, { opacity: 0, x: card.dataset.side === "left" ? -60 : 60, y: 12 });
            });

            iconWrapRefs.current.forEach((icon) => {
                if (!icon) return;
                gsap.set(icon, { color: "#1e3a50", backgroundColor: "#071422", borderColor: "#0f2233" });
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    scroller: mainScroller || window,
                    start: "top 80%",
                    end: "bottom 100%",
                    scrub: 1.5,
                    invalidateOnRefresh: true,
                    markers: false,
                },
            });

            const totalDur = 8;

            // Main line draws
            tl.to(lineFill, { scaleY: 1, ease: "none", duration: totalDur }, 0);

            // Floating arrows pulse down the line between steps
            floatArrowRefs.current.forEach((arrow, i) => {
                if (!arrow) return;
                const t = (i / data.length) * totalDur * 0.9;
                tl.to(arrow, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, t);
                tl.to(arrow, { opacity: 0, y: 12, duration: 0.3, ease: "power2.in" }, t + 0.4);
            });

            data.forEach((_, i) => {
                const t = ((i + 0.5) / data.length) * totalDur * 0.95;

                // Dot pops in
                const dot = dotRefs.current[i];
                if (dot) {
                    tl.to(dot, {
                        scale: 1,
                        opacity: 1,
                        backgroundColor: "#0c2035",
                        borderColor: "#8e51ff",
                        boxShadow: "0 0 0 6px #8e51ff18, 0 0 24px #8e51ff55",
                        duration: 0.4,
                        ease: "back.out(2.5)",
                    }, t);
                }

                // SVG connector draws
                const svgWrap = svgWrapRefs.current[i];
                const path = svgConnectorRefs.current[i];
                if (svgWrap && path) {
                    tl.to(svgWrap, { opacity: 1, duration: 0.1 }, t + 0.05);
                    tl.to(path, {
                        strokeDashoffset: 0,
                        duration: 1,
                        ease: "power2.inOut",
                    }, t + 0.1);
                }

                // Card slides in
                const card = cardRefs.current[i];
                if (card) {
                    tl.to(card, {
                        opacity: 1, x: 0, y: 0,
                        duration: 0.55,
                        ease: "power3.out",
                    }, t + 0.3);
                }

                // Icon activates
                const icon = titleRefs.current[i];
                if (icon) {
                    tl.to(icon, {
                        color: "#8e51ff",
                        duration: 0.4,
                        ease: "power2.out",
                    }, t + 0.35);
                }
            });

            ScrollTrigger.refresh();
        }, sectionRef);

        return () => {
            ctx.revert();
            ScrollTrigger.defaults({});
        };
    }, [data]);

    // Row height for connector SVG sizing
    const ROW_HEIGHT = 200;
    // How far card extends from center line
    const CARD_OFFSET = 60; // px gap from center to card start
    // Connector curve dimensions
    const CONN_WIDTH = 200;
    const CONN_HEIGHT = 10;

    return (
        <section
            ref={sectionRef}
            className="relative w-full py-44 overflow-visible"
        >
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: `radial-gradient(circle at 50% 0%, #8e51ff0a 0%, transparent 55%)`,
            }} />
            <div className="absolute inset-0 pointer-events-none opacity-20" style={{
                backgroundImage: `radial-gradient(#8e51ff12 1px, transparent 1px)`,
                backgroundSize: "44px 44px",
            }} />

            {/* Header */}
            {/* {header} */}

            {/* Timeline */}
            <div className="my-container relative">

                {/* Static track */}
                <div className="absolute left-1/2 -translate-x-1/2" style={{
                    top: 0, bottom: 0, width: "2px",
                    background: "linear-gradient(180deg, #8e51ff10, #8e51ff18, #8e51ff10)",
                }} />

                {/* Animated fill */}
                <div ref={lineFillRef} className="absolute left-1/2 -translate-x-1/2" style={{
                    top: 0, bottom: 0, width: "2px",
                    background: "linear-gradient(180deg, #8e51ff 0%, #6d3cbf 50%, #a76dff 100%)",
                    boxShadow: "0 0 8px #8e51ff88",
                }} />

                {/* Floating arrows on the line (one per gap between steps) */}
                {data.map((_, i) => (
                    <div
                        key={`arrow-${i}`}
                        ref={(el) => { floatArrowRefs.current[i] = el; }}
                        className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none"
                        style={{ top: `${(i / data.length) * 100 + 100 / data.length / 2}%` }}
                    >
                        <ArrowDown size={20} color="#8e51ff" />
                    </div>
                ))}

                {/* Steps Wrapper */}
                <div className="relative">

                    {/* MOBILE TIMELINE (<640px) */}
                    <div className="flex sm:hidden flex-col relative">

                        {/* Center vertical line */}
                        <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 w-[2px] h-full"
                            style={{
                                background: "linear-gradient(180deg, #8e51ff 0%, #6d3cbf 50%, #a76dff 100%)",
                                boxShadow: "0 0 8px #8e51ff88",
                            }}
                        />

                        {data.map((item, i) => (
                            <div key={i} className="relative flex flex-col items-center py-12">

                                {/* DOT */}
                                <div
                                    ref={(el) => { dotRefs.current[i] = el; }}
                                    className="z-20 rounded-full border-2 flex items-center justify-center mb-6 text-lg font-bold text-violet-400"
                                    style={{
                                        width: "56px",
                                        height: "56px",
                                        backgroundColor: "#09151e",
                                        borderColor: "#8e51ff",
                                    }}
                                >
                                    {item.title}
                                </div>

                                {/* CARD */}
                                <div
                                    ref={(el) => { cardRefs.current[i] = el; }}
                                    data-side="center"
                                    className="w-full rounded-2xl flex flex-col gap-4 p-5 bg-[#1a112a] border border-border"
                                    style={{
                                        boxShadow: "0 8px 48px #00000034, inset 0 1px 0 #ffffff07",
                                    }}
                                >
                                    <h3
                                        ref={(el) => { titleRefs.current[i] = el; }}
                                        className="text-foreground font-bold text-lg"
                                        style={{ color: "#8e51ff", transition: "color 0.4s ease" }}
                                    >
                                        {item.title}
                                    </h3>
                                    <div className="text-foreground/90">
                                        {item.content}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* DESKTOP TIMELINE (>=640px) */}
                    <div className="hidden sm:flex flex-col">
                        {data.map((item, i) => {
                            const isRight = i % 2 === 0; // Alternate: 0=right, 1=left, 2=right, etc.
                            return (
                                <div
                                    key={i}
                                    className="relative flex items-center"
                                    style={{ minHeight: `${ROW_HEIGHT}px` }}
                                >
                                    {/* CENTER DOT — large circle with year inside */}
                                    <div
                                        ref={(el) => { dotRefs.current[i] = el; }}
                                        className="absolute left-1/2 -translate-x-1/2 z-20 rounded-full border-2 flex items-center justify-center font-bold text-lg"
                                        style={{
                                            width: "64px",
                                            height: "64px",
                                            backgroundColor: "#1a3a55",
                                            borderColor: "#8e51ff",
                                            color: "#8e51ff",
                                        }}
                                    >
                                        {item.title}
                                    </div>

                                    {/* LEFT SIDE */}
                                    <div className="w-full md:w-1/2 flex md:justify-end pr-[10px] md:pr-[60px]">
                                        {!isRight && (
                                            <div className="relative flex items-center justify-end w-full">
                                                <svg
                                                    ref={(el) => { svgWrapRefs.current[i] = el; }}
                                                    className="absolute pointer-events-none -scale-x-100 right-[-30px] md:right-[-35px]"
                                                    style={{
                                                        width: `${CONN_WIDTH}px`,
                                                        height: `${CONN_HEIGHT + 30}px`,
                                                        top: "50%",
                                                        overflow: "visible",
                                                    }}
                                                    overflow="visible"
                                                >
                                                    <path
                                                        ref={(el) => { svgConnectorRefs.current[i] = el; }}
                                                        d={`M 0 0 H ${CONN_WIDTH - 32} Q ${CONN_WIDTH - 12} 0 ${CONN_WIDTH - 12} 20 V ${CONN_HEIGHT + 30}`}
                                                        fill="none"
                                                        stroke="#8e51ff"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        style={{ filter: "drop-shadow(0 0 4px #8e51ff88)" }}
                                                    />
                                                </svg>

                                                {/* Card */}
                                                <div
                                                    ref={(el) => { cardRefs.current[i] = el; }}
                                                    data-side="left"
                                                    className="top-[115px] bg-primary-gradient border border-border relative rounded-2xl flex flex-col gap-4 p-5 lg:p-6 shadow-[0_8px_48px_#00000026,inset_0_1px_0_#0000000d] dark:shadow-[0_8px_48px_#00000099,inset_0_1px_0_#ffffff07]"
                                                    style={{
                                                        width: "90%",
                                                    }}
                                                >
                                                    <h3
                                                        ref={(el) => { titleRefs.current[i] = el; }}
                                                        className="text-foreground font-bold text-lg lg:text-xl"
                                                        style={{ color: "#1e3a50", transition: "color 0.4s ease" }}
                                                    >
                                                        {item.title}
                                                    </h3>
                                                    <div className="text-foreground/80 text-sm lg:text-base 2xl:text-lg">
                                                        {item.content}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* RIGHT SIDE */}
                                    <div className="w-full md:w-1/2 flex md:justify-start pl-[10px] md:pl-[60px]">
                                        {isRight && (
                                            <div className="relative flex items-center justify-start w-full">
                                                <svg
                                                    ref={(el) => { svgWrapRefs.current[i] = el; }}
                                                    className="absolute pointer-events-none left-[-30px] md:left-[-35px]"
                                                    style={{
                                                        width: `${CONN_WIDTH}px`,
                                                        height: `${CONN_HEIGHT + 30}px`,
                                                        top: "50%",
                                                        overflow: "visible",
                                                    }}
                                                    overflow="visible"
                                                >
                                                    <path
                                                        ref={(el) => { svgConnectorRefs.current[i] = el; }}
                                                        d={`M 0 0 H ${CONN_WIDTH - 32} Q ${CONN_WIDTH - 12} 0 ${CONN_WIDTH - 12} 20 V ${CONN_HEIGHT + 30}`}
                                                        fill="none"
                                                        stroke="#8e51ff"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        style={{ filter: "drop-shadow(0 0 4px #8e51ff88)" }}
                                                    />
                                                </svg>

                                                {/* Card */}
                                                <div
                                                    ref={(el) => { cardRefs.current[i] = el; }}
                                                    data-side="right"
                                                    className="top-[115px] bg-primary-gradient border border-border relative rounded-2xl flex flex-col gap-4 p-5 lg:p-6 shadow-[0_8px_48px_#00000026,inset_0_1px_0_#0000000d] dark:shadow-[0_8px_48px_#00000099,inset_0_1px_0_#ffffff07]"
                                                    style={{
                                                        width: "90%",
                                                    }}
                                                >
                                                    <h3
                                                        ref={(el) => { titleRefs.current[i] = el; }}
                                                        className="text-foreground font-bold text-lg lg:text-xl"
                                                        style={{ color: "#1e3a50", transition: "color 0.4s ease" }}
                                                    >
                                                        {item.title}
                                                    </h3>
                                                    <div className="text-foreground/80 text-sm lg:text-base 2xl:text-lg">
                                                        {item.content}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}