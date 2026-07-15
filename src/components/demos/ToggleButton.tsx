"use client";

import { useState, useCallback } from "react";
import DemoCard from "@/components/ui/DemoCard";

const displayCode = `"use client";
import { useState, useCallback } from "react";

export default function ToggleButton() {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = useCallback(() => {
    setIsOn((v) => !v);
  }, []);

  return (
    <div
      className="relative cursor-pointer"
      style={{ width: 47, height: 22 }}
      onClick={handleToggle}
    >
      <svg
        width="47"
        height="22"
        viewBox="0 0 47 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip)">
          <rect width="47" height="22" rx="4" fill="black" />
          {/* Track */}
          <rect
            fill="#483AB2"
            style={{
              transform: \`translate(\${isOn ? 1 : 23}px, \${isOn ? 1 : 10}px)\`,
              width: isOn ? 45 : 1,
              height: isOn ? 20 : 1,
              rx: isOn ? 3 : 10,
              opacity: isOn ? 1 : 0,
              transition: "all 0.3s cubic-bezier(0.5, 0, 0.5, 1)",
            }}
          />
          {/* Knob */}
          <g
            style={{
              transform: \`translate(\${isOn ? 27 : 2}px, 2px) rotate(\${isOn ? 90 : 0}deg)\`,
              transformOrigin: "9px 9px",
              transition: "transform 0.3s cubic-bezier(0.5, 0, 0.5, 1)",
            }}
          >
            <rect width="18" height="18" rx="2" fill="white" />
          </g>
        </g>
        <defs>
          <clipPath id="clip">
            <rect width="47" height="22" rx="4" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}`;

export default function ToggleButton() {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = useCallback(() => {
    setIsOn((v) => !v);
  }, []);

  return (
    <DemoCard code={displayCode} label="开关切换">
      <div
        className="relative cursor-pointer"
        style={{ width: 47, height: 22 }}
        onClick={handleToggle}
      >
        <svg
          width="47"
          height="22"
          viewBox="0 0 47 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#toggle-clip)">
            {/* Background */}
            <rect width="47" height="22" rx="4" fill="black" />

            {/* Track (Rectangle_10): grows from center to full rounded rect */}
            <rect
              fill="#483AB2"
              style={{
                transform: `translate(${isOn ? 1 : 23}px, ${isOn ? 1 : 10}px)`,
                width: isOn ? 45 : 1,
                height: isOn ? 20 : 1,
                rx: isOn ? 3 : 10,
                opacity: isOn ? 1 : 0,
                transition: `
                  transform 0.3s cubic-bezier(0.5, 0, 0.5, 1),
                  width 0.3s cubic-bezier(0.5, 0, 0.5, 1),
                  height 0.3s cubic-bezier(0.5, 0, 0.5, 1),
                  rx 0.3s cubic-bezier(0.5, 0, 0.5, 1),
                  opacity 0.3s linear
                `,
              }}
            />

            {/* Knob (Frame_5364): translates, rotates 90° */}
            <g
              style={{
                transform: `translate(${isOn ? 27 : 2}px, 2px) rotate(${isOn ? 90 : 0}deg)`,
                transformOrigin: "9px 9px",
                transition:
                  "transform 0.3s cubic-bezier(0.5, 0, 0.5, 1)",
              }}
            >
              <rect width="18" height="18" rx="2" fill="white" />
            </g>
          </g>
          <defs>
            <clipPath id="toggle-clip">
              <rect width="47" height="22" rx="4" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </div>
    </DemoCard>
  );
}
