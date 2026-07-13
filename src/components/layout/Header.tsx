"use client";

import { usePathname } from "next/navigation";

const breadcrumbMap: Record<string, string> = {
  "/categories/status-feedback": "状态反馈",
  "/categories/page-transition": "页面过渡",
  "/categories/guidance": "引导与提示",
  "/categories/scroll-list": "内容滚动与列表动效",
  "/categories/micro-interaction": "组件微交互",
  "/categories/decoration": "装饰与氛围动效",
};

export default function Header() {
  const pathname = usePathname();
  const title = breadcrumbMap[pathname] || "Motion UI";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-sidebar-border bg-sidebar-bg/80 backdrop-blur-md px-8">
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-lg border border-card-border bg-card-bg px-3 py-1.5 text-sm text-muted cursor-pointer hover:border-accent/40 transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span>搜索组件...</span>
          <kbd className="ml-4 rounded border border-card-border bg-background px-1.5 py-0.5 text-xs text-muted">
            ⌘K
          </kbd>
        </div>

      </div>
    </header>
  );
}
