"use client";

import { useCallback, useRef } from "react";
import { DotLottieReact, type DotLottie } from "@lottiefiles/dotlottie-react";
import DemoCard from "@/components/ui/DemoCard";

// Code to display in the left panel
const displayCode = `"use client";
import { useCallback, useRef } from "react";
import { DotLottieReact, type DotLottie } from "@lottiefiles/dotlottie-react";

export default function ColorChangeButton() {
  // 用 ref 而非 useState，避免 useCallback 闭包陈旧问题
  const dotLottieRef = useRef<DotLottie | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  // 1=正向播放（黑→白），-1=倒放（白→黑，回到第一帧）
  const directionRef = useRef<number>(1);
  const playIdRef = useRef<number>(0);

  // 每次点击切换一次方向：第 1 次正向、第 2 次倒放、第 3 次正向……
  const handleClick = useCallback(async () => {
    if (isPlayingRef.current || !dotLottieRef.current) return;
    isPlayingRef.current = true;
    playIdRef.current += 1;
    const myPlayId = playIdRef.current;
    const d = dotLottieRef.current;
    const mode = directionRef.current === 1 ? "forward" : "reverse";
    // 关键：不要调用 d.stop()，否则会把当前 frame 重置为 0，
    // 正向播完停在 frame=52，stop() 一下就归零，reverse 就没起点了。
    await d.setMode(mode);
    await d.play();

    // 轮询检测当前 frame 是否到达终态
    const interval = setInterval(() => {
      if (playIdRef.current !== myPlayId) {
        clearInterval(interval);
        return;
      }
      const f = d.currentFrame;
      const reached = directionRef.current === 1
        ? f >= 52
        : f <= 0;
      if (reached) {
        clearInterval(interval);
        directionRef.current *= -1;
        isPlayingRef.current = false;
      }
    }, 50);
  }, []);

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer"
      style={{ transform: "rotate(180deg)" }}
    >
      <DotLottieReact
        src="/lotties/color-change-button.lottie"
        autoplay={false}
        loop={false}
        backgroundColor="transparent"
        renderConfig={{ freezeOnOffscreen: false }}
        style={{ width: 134, height: 56 }}
        dotLottieRefCallback={(d) => { dotLottieRef.current = d; }}
      />
    </div>
  );
}`;

export default function ColorChangeButton() {
  // 用 ref 而非 useState，避免 useCallback 闭包陈旧问题
  const dotLottieRef = useRef<DotLottie | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  // 1=正向播放（黑→白），-1=倒放（白→黑，回到第一帧）
  const directionRef = useRef<number>(1);
  const playIdRef = useRef<number>(0);

  // 每次点击切换一次方向：第 1 次正向、第 2 次倒放、第 3 次正向……
  const handleClick = useCallback(async () => {
    if (isPlayingRef.current || !dotLottieRef.current) return;
    isPlayingRef.current = true;
    playIdRef.current += 1;
    const myPlayId = playIdRef.current;
    const d = dotLottieRef.current;
    const mode = directionRef.current === 1 ? "forward" : "reverse";
    // 关键：不要调用 d.stop()，否则会把当前 frame 重置为 0，
    // 正向播完停在 frame=52，stop() 一下就归零，reverse 就没起点了。
    await d.setMode(mode);
    await d.play();

    // 轮询检测当前 frame 是否到达终态
    const interval = setInterval(() => {
      if (playIdRef.current !== myPlayId) {
        clearInterval(interval);
        return;
      }
      const f = d.currentFrame;
      const reached = directionRef.current === 1
        ? f >= 52
        : f <= 0;
      if (reached) {
        clearInterval(interval);
        directionRef.current *= -1;
        isPlayingRef.current = false;
      }
    }, 50);
  }, []);

  return (
    <DemoCard
      code={displayCode}
      label="颜色变化"
    >
      <div
        onClick={handleClick}
        className="cursor-pointer"
        style={{ transform: "rotate(180deg)" }}
      >
        <DotLottieReact
          src="/lotties/color-change-button.lottie"
          autoplay={false}
          loop={false}
          backgroundColor="transparent"
          renderConfig={{ freezeOnOffscreen: false }}
          style={{ width: 134, height: 56 }}
          dotLottieRefCallback={(d) => {
            dotLottieRef.current = d;
            if (typeof window !== "undefined") {
              (window as unknown as { __dotLottie?: DotLottie | null }).__dotLottie = d;
            }
          }}
        />
      </div>
    </DemoCard>
  );
}
