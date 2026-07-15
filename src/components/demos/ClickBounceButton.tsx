"use client";

import { useState, useCallback } from "react";
import { motion, type Variants } from "motion/react";
import DemoCard from "@/components/ui/DemoCard";

type BezierTuple = [number, number, number, number];

// Keyframe data from Figma motion export
const scaleXKeyframes = [
  { time: 0, value: 1, easing: [0.2, 0, 0.6, 1] as BezierTuple },
  { time: 110.428, value: 1.18, easing: [0.34, 1.2, 0.64, 1] as BezierTuple },
  { time: 331.283, value: 0.88, easing: [0.34, 1.2, 0.64, 1] as BezierTuple },
  { time: 496.925, value: 1.08, easing: [0.34, 1.2, 0.64, 1] as BezierTuple },
  { time: 634.96, value: 0.96, easing: [0.34, 1.2, 0.64, 1] as BezierTuple },
  { time: 759.192, value: 1.02, easing: [0, 0, 0.58, 1] as BezierTuple },
  { time: 966.242, value: 1 },
];

const scaleYKeyframes = [
  { time: 0, value: 1, easing: [0.2, 0, 0.6, 1] as BezierTuple },
  { time: 110.428, value: 0.82, easing: [0.34, 1.2, 0.64, 1] as BezierTuple },
  { time: 331.283, value: 1.14, easing: [0.34, 1.2, 0.64, 1] as BezierTuple },
  { time: 496.925, value: 0.92, easing: [0.34, 1.2, 0.64, 1] as BezierTuple },
  { time: 634.96, value: 1.05, easing: [0.34, 1.2, 0.64, 1] as BezierTuple },
  { time: 759.192, value: 0.98, easing: [0, 0, 0.58, 1] as BezierTuple },
  { time: 966.242, value: 1 },
];

const DURATION = 966.242; // ms
const easeArray = scaleXKeyframes
  .slice(0, -1)
  .map((k) => k.easing!);

const clickAnimationVariants: Variants = {
  idle: { scaleX: 1, scaleY: 1 },
  clicked: {
    scaleX: scaleXKeyframes.map((k) => k.value),
    scaleY: scaleYKeyframes.map((k) => k.value),
    transition: {
      duration: DURATION / 1000,
      times: scaleXKeyframes.map((k) => k.time / DURATION),
      ease: easeArray,
    },
  },
};

// Code to display in the left panel
const displayCode = `"use client";
import { useState } from "react";
import { motion, type Variants } from "motion/react";

// Figma motion keyframes — scaleX
const scaleX = [
  { t: 0,    v: 1,    ease: [0.2, 0, 0.6, 1] },
  { t: 110,  v: 1.18, ease: [0.34, 1.2, 0.64, 1] },
  { t: 331,  v: 0.88, ease: [0.34, 1.2, 0.64, 1] },
  { t: 497,  v: 1.08, ease: [0.34, 1.2, 0.64, 1] },
  { t: 635,  v: 0.96, ease: [0.34, 1.2, 0.64, 1] },
  { t: 759,  v: 1.02, ease: [0, 0, 0.58, 1] },
  { t: 966,  v: 1 },
];

// Figma motion keyframes — scaleY (squeeze & stretch)
const scaleY = [
  { t: 0,    v: 1,    ease: [0.2, 0, 0.6, 1] },
  { t: 110,  v: 0.82, ease: [0.34, 1.2, 0.64, 1] },
  { t: 331,  v: 1.14, ease: [0.34, 1.2, 0.64, 1] },
  { t: 497,  v: 0.92, ease: [0.34, 1.2, 0.64, 1] },
  { t: 635,  v: 1.05, ease: [0.34, 1.2, 0.64, 1] },
  { t: 759,  v: 0.98, ease: [0, 0, 0.58, 1] },
  { t: 966,  v: 1 },
];

const DURATION = 966; // ms
const ease = scaleX.slice(0, -1).map(k => k.ease);

const variants: Variants = {
  idle: { scaleX: 1, scaleY: 1 },
  clicked: {
    scaleX: scaleX.map(k => k.v),
    scaleY: scaleY.map(k => k.v),
    transition: {
      duration: DURATION / 1000,
      times: scaleX.map(k => k.t / DURATION),
      ease,
    },
  },
};

export default function ClickBounceButton() {
  const [key, setKey] = useState(0);
  const [playing, setPlaying] = useState(false);

  return (
    <motion.button
      key={key}
      style={{ backgroundColor: "#000000", width: 134, height: 56, borderRadius: 8 }}
      className="cursor-pointer"
      initial="idle"
      animate={playing ? "clicked" : "idle"}
      variants={variants}
      onAnimationComplete={() => setPlaying(false)}
      onClick={() => { setKey(k => k + 1); setPlaying(true); }}
    >
      <span style={{ color: "#ffffff", fontSize: 24 }}>button</span>
    </motion.button>
  );
}`;

export default function ClickBounceButton() {
  const [animKey, setAnimKey] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setAnimKey((k) => k + 1);
  }, [isAnimating]);

  return (
    <DemoCard
      code={displayCode}
      label="QQ弹弹"
    >
      <motion.button
        key={animKey}
        className="inline-flex cursor-pointer items-center justify-center gap-2.5"
        style={{ backgroundColor: "#000000", width: 134, height: 56, borderRadius: 8 }}
        initial="idle"
        animate={isAnimating ? "clicked" : "idle"}
        variants={clickAnimationVariants}
        onAnimationComplete={() => setIsAnimating(false)}
        onClick={handleClick}
      >
        <span className="font-normal" style={{ color: "#ffffff", fontSize: 24 }}>
          button
        </span>
      </motion.button>
    </DemoCard>
  );
}
