"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import DemoCard from "@/components/ui/DemoCard";

const displayCode = `"use client";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function ThinkingAnimation() {
  return (
    <DotLottieReact
      src="/lotties/thinking"
      autoplay
      loop
      backgroundColor="transparent"
      renderConfig={{ freezeOnOffscreen: false }}
      style={{ width: 120, height: 120 }}
    />
  );
}`;

export default function ThinkingAnimation() {
  return (
    <DemoCard code={displayCode} label="思考中">
      <DotLottieReact
        src="/lotties/thinking"
        autoplay
        loop
        backgroundColor="transparent"
        renderConfig={{ freezeOnOffscreen: false }}
        style={{ width: 120, height: 120 }}
      />
    </DemoCard>
  );
}
