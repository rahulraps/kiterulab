"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function CubeAssembly() {
    const assemblyRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const pillRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const assembly = assemblyRef.current;
        if (!assembly) return;

        // Browserbase-style vibrant colors
        const palette: Record<string, string[]> = {
            front: Array(9).fill("#F97316"),
            back: Array(9).fill("#6366F1"),
            right: Array(9).fill("#3B82F6"),
            left: Array(9).fill("#22C55E"),
            top: Array(9).fill("#FACC15"),
            bottom: Array(9).fill("#EC4899"),
        };

        // Responsive sizing
        const w = window.innerWidth;
        let SIZE: number, GAP: number, HALF: number, RADIUS: number;

        if (w <= 480) {
            SIZE = 26; GAP = 3; HALF = 13; RADIUS = 3;
        } else if (w <= 768) {
            SIZE = 32; GAP = 3; HALF = 16; RADIUS = 4;
        } else {
            SIZE = 38; GAP = 4; HALF = 19; RADIUS = 5;
        }

        const STEP = SIZE + GAP;

        // Escape cube position (corner: x=2, y=0, z=2)
        const ESCAPE_X = 2, ESCAPE_Y = 0, ESCAPE_Z = 2;

        for (let y = 0; y < 3; y++) {
            for (let z = 0; z < 3; z++) {
                for (let x = 0; x < 3; x++) {
                    const cube = document.createElement("div");
                    cube.className = "mini-cube";
                    cube.style.width = SIZE + "px";
                    cube.style.height = SIZE + "px";

                    const tx = (x - 1) * STEP;
                    const ty = (y - 1) * STEP;
                    const tz = (z - 1) * STEP;

                    const homeTransform = `translate3d(${tx}px, ${ty}px, ${tz}px)`;
                    cube.style.setProperty("--home-pos", homeTransform);
                    cube.style.transform = homeTransform;

                    if (x === ESCAPE_X && y === ESCAPE_Y && z === ESCAPE_Z) {
                        cube.classList.add("escaping");
                    }

                    const faces = ["front", "back", "right", "left", "top", "bottom"];
                    faces.forEach((dir) => {
                        const face = document.createElement("div");
                        face.className = `face face-${dir}`;
                        face.style.width = SIZE + "px";
                        face.style.height = SIZE + "px";
                        face.style.borderRadius = RADIUS + "px";

                        switch (dir) {
                            case "front": face.style.transform = `translateZ(${HALF}px)`; break;
                            case "back": face.style.transform = `rotateY(180deg) translateZ(${HALF}px)`; break;
                            case "right": face.style.transform = `rotateY(90deg) translateZ(${HALF}px)`; break;
                            case "left": face.style.transform = `rotateY(-90deg) translateZ(${HALF}px)`; break;
                            case "top": face.style.transform = `rotateX(90deg) translateZ(${HALF}px)`; break;
                            case "bottom": face.style.transform = `rotateX(-90deg) translateZ(${HALF}px)`; break;
                        }

                        const colorIndex = y * 3 + x;
                        face.style.background = palette[dir][colorIndex];
                        face.style.boxShadow = "inset 0 0 0 1px rgba(255,255,255,0.18)";

                        cube.appendChild(face);
                    });

                    assembly.appendChild(cube);
                }
            }
        }

        assembly.style.transformOrigin = "center center";

        // Cleanup on unmount
        return () => {
            while (assembly.firstChild) {
                assembly.removeChild(assembly.firstChild);
            }
        };
    }, []);

    // Mouse parallax
    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return;
        if ("ontouchstart" in window) return;

        let mx = 0, my = 0, cx = 0, cy = 0;
        let animId: number;

        const handleMouseMove = (e: MouseEvent) => {
            mx = (e.clientX / window.innerWidth - 0.5) * 14;
            my = (e.clientY / window.innerHeight - 0.5) * 10;
        };

        document.addEventListener("mousemove", handleMouseMove);

        function tick() {
            cx += (mx - cx) * 0.045;
            cy += (my - cy) * 0.045;
            stage!.style.transform = `translate(${cx}px, ${cy}px)`;
            animId = requestAnimationFrame(tick);
        }
        tick();

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(animId);
        };
    }, []);

    // Pill magnetic hover
    useEffect(() => {
        const pill = pillRef.current;
        if (!pill) return;
        if ("ontouchstart" in window) return;

        const handleMouseMove = (e: MouseEvent) => {
            const r = pill.getBoundingClientRect();
            const dx = (e.clientX - r.left - r.width / 2) * 0.1;
            const dy = (e.clientY - r.top - r.height / 2) * 0.1;
            pill.style.transform = `translate(${dx}px, ${dy}px)`;
        };

        const handleMouseLeave = () => {
            pill.style.transition = "transform 0.35s cubic-bezier(0.16,1,0.3,1)";
            pill.style.transform = "translate(0,0)";
            setTimeout(() => {
                pill.style.transition = "";
            }, 350);
        };

        pill.addEventListener("mousemove", handleMouseMove);
        pill.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            pill.removeEventListener("mousemove", handleMouseMove);
            pill.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <>
            {/* Subtle dot grid */}
            <div className="dot-grid"></div>

            {/* Main content */}
            <main className="main">
                {/* Brand */}
                <div className="brand" data-animate="1">
                    <svg className="brand-mark" width="30" height="30" viewBox="0 0 30 30" fill="none">
                        <rect x="2" y="2" width="26" height="26" rx="7" fill="#F97316" />
                        <path d="M10 15L15 10L20 15L15 20Z" fill="white" opacity="0.9" />
                    </svg>
                    <span className="brand-name">Kiteru Lab</span>
                </div>

                {/* Announcement pill */}
                <Link href="/stories" className="pill-link" data-animate="2">
                    <div className="pill" ref={pillRef}>
                        <span className="pill-dot"></span>
                        <span>New: Kiteru Lab Stories. Play the Ramayana</span>
                    </div>
                </Link>

                {/* 3x3x3 Cube Assembly */}
                <div className="cube-stage" id="cubeStage" data-animate="3" ref={stageRef}>
                    <div className="cube-assembly" id="cubeAssembly" ref={assemblyRef}>
                        {/* 27 small cubes generated by JS */}
                    </div>
                    <div className="cube-shadow"></div>
                </div>

                {/* Heading */}
                <h1 className="heading" data-animate="4">
                    Something&apos;s Cooking<span className="dot">.</span>
                </h1>

                {/* Subtitle */}
                <p className="subtitle" data-animate="5">
                    We&apos;re crafting the future, one pixel at a time.
                </p>

                {/* Status */}
                <div className="status" data-animate="6">
                    <span className="status-indicator"></span>
                    <span className="status-text">In Development</span>
                </div>
            </main>
        </>
    );
}
