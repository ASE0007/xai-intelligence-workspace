"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STAGES = [
  {
    id: "ingest",
    index: "01",
    label: "Ingest Data",
    description:
      "Structured or unstructured, Xai reads all of it: logs, documents, streams, spreadsheets, without a schema fight.",
  },
  {
    id: "analyze",
    index: "02",
    label: "Analyze with AI",
    description:
      "Models trained for pattern and anomaly detection turn volume into meaning.",
  },
  {
    id: "insight",
    index: "03",
    label: "Generate Insight",
    description:
      "Insight becomes a decision-ready signal, and, where appropriate, an automated action.",
  },
];

const LINE_COUNT = 16;

// Three geometric states for the line field: scattered (raw signals),
// converging (being analyzed), resolved (organized, radial -- insight).
function buildLineStates() {
  const scattered = [];
  const converging = [];
  const resolved = [];
  for (let i = 0; i < LINE_COUNT; i++) {
    scattered.push({
      x: (Math.random() - 0.5) * 240,
      y: (Math.random() - 0.5) * 240,
      rotation: Math.random() * 360,
      scaleY: 0.7 + Math.random() * 1.1,
      opacity: 0.25 + Math.random() * 0.3,
    });

    const angle = (360 / LINE_COUNT) * i;
    const rad = (angle * Math.PI) / 180;
    converging.push({
      x: Math.cos(rad) * 55,
      y: Math.sin(rad) * 55,
      rotation: angle + 90 + (Math.random() - 0.5) * 12,
      scaleY: 1.3,
      opacity: 0.5,
    });
    resolved.push({
      x: Math.cos(rad) * 92,
      y: Math.sin(rad) * 92,
      rotation: angle + 90,
      scaleY: 1.75,
      opacity: 0.85,
    });
  }
  return { scattered, converging, resolved };
}

export default function InsightFlow() {
  const containerRef = useRef(null);
  const textRefs = useRef([]);
  const lineRefs = useRef([]);

  useEffect(() => {
    const { scattered, converging, resolved } = buildLineStates();
    const lineStates = [scattered, converging, resolved];

    const ctx = gsap.context(() => {
      const texts = textRefs.current;
      gsap.set(texts, { opacity: 0, y: 32 });
      gsap.set(texts[0], { opacity: 1, y: 0 });

      lineRefs.current.forEach((line, i) => {
        gsap.set(line, { ...scattered[i], transformOrigin: "0px 0px" });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${STAGES.length * 100}%`,
          scrub: 0.7,
          pin: true,
        },
      });

      STAGES.forEach((_, i) => {
        if (i === 0) return;
        const at = i - 0.5;
        tl.to(texts[i - 1], { opacity: 0, y: -32, duration: 0.5 }, at)
          .to(texts[i], { opacity: 1, y: 0, duration: 0.5 }, at)
          .to(
            lineRefs.current,
            {
              x: (idx) => lineStates[i][idx].x,
              y: (idx) => lineStates[i][idx].y,
              rotation: (idx) => lineStates[i][idx].rotation,
              scaleY: (idx) => lineStates[i][idx].scaleY,
              opacity: (idx) => lineStates[i][idx].opacity,
              duration: 0.6,
              ease: "power2.inOut",
            },
            at
          );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen overflow-hidden bg-ink"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <svg viewBox="-160 -160 320 320" className="h-[70vmin] w-[70vmin]">
          {Array.from({ length: LINE_COUNT }).map((_, i) => (
            <line
              key={i}
              ref={(el) => (lineRefs.current[i] = el)}
              x1={0}
              y1={0}
              x2={0}
              y2={-20}
              stroke="#a5a8f5"
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-2xl flex-col items-center justify-center px-6 text-center">
        {STAGES.map((stage, i) => (
          <div
            key={stage.id}
            ref={(el) => (textRefs.current[i] = el)}
            className="absolute flex flex-col items-center px-6"
          >
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
              {stage.index} — Stage {i + 1} of {STAGES.length}
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-paper md:text-5xl">
              {stage.label}
            </h2>
            <p className="mt-4 max-w-md text-paper/65">{stage.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
