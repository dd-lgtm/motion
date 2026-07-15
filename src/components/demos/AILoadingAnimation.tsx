"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import DemoCard from "@/components/ui/DemoCard";

const displayCode = `"use client";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function AILoadingAnimation() {
  return (
    <DotLottieReact
      src="/lotties/AI_lording.lottie"
      autoplay
      loop
      backgroundColor="transparent"
      renderConfig={{ freezeOnOffscreen: false }}
      style={{ width: 120, height: 120 }}
    />
  );
}`;

export default function AILoadingAnimation() {
  return (
    <DemoCard code={displayCode} label="AI 加载">
      <DotLottieReact
        src="/lotties/AI_lording.lottie"
        autoplay
        loop
        backgroundColor="transparent"
        renderConfig={{ freezeOnOffscreen: false }}
        style={{ width: 120, height: 120 }}
      />
    </DemoCard>
  );
}
