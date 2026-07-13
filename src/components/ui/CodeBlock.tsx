"use client";

import { useState, useRef, useEffect } from "react";

interface CodeBlockProps {
  code: string;
  maxLines?: number;
  language?: string;
}

export default function CodeBlock({
  code,
  maxLines = 10,
  language = "tsx",
}: CodeBlockProps) {
  const [expanded, setExpanded] = useState(false);
  const [needsCollapse, setNeedsCollapse] = useState(false);
  const codeRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (codeRef.current) {
      const lineCount = code.split("\n").length;
      setNeedsCollapse(lineCount > maxLines);
    }
  }, [code, maxLines]);

  return (
    <div className="relative h-full overflow-hidden rounded-lg bg-white">
      {/* Language badge */}
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2">
        <span className="text-xs text-gray-400">{language}</span>
      </div>

      {/* Code content */}
      <div className="relative">
        <pre
          ref={codeRef}
          className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-gray-700"
          style={{
            maxHeight: expanded ? "none" : `${maxLines * 24 + 32}px`,
          }}
        >
          <code>{code}</code>
        </pre>

        {/* Gradient overlay when collapsed */}
        {needsCollapse && !expanded && (
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
        )}
      </div>

      {/* Expand/Collapse button */}
      {needsCollapse && (
        <div className="flex justify-center border-t border-gray-200 py-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-gray-400 transition-colors hover:text-gray-600"
          >
            {expanded ? "▲" : "▼"}
          </button>
        </div>
      )}
    </div>
  );
}
