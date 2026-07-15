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


    </header>
  );
}
