"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    label: "状态反馈",
    href: "/categories/status-feedback",
  },
  {
    label: "页面过渡",
    href: "/categories/page-transition",
  },
  {
    label: "引导与提示",
    href: "/categories/guidance",
  },
  {
    label: "内容滚动与列表动效",
    href: "/categories/scroll-list",
  },
  {
    label: "组件微交互",
    href: "/categories/micro-interaction",
  },
  {
    label: "装饰与氛围动效",
    href: "/categories/decoration",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 z-30 flex h-screen w-64 flex-col bg-sidebar-bg border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 px-6 border-b border-sidebar-border">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white text-sm font-bold">
          M
        </div>
        <div>
          <h1 className="text-sm font-semibold text-foreground">Motion UI</h1>
          <p className="text-xs text-muted">动效组件库</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-lg px-3 py-2.5 text-sm transition-all duration-200 mb-0.5 ${
                isActive
                  ? "bg-accent-bg text-accent font-medium"
                  : "text-muted hover:text-foreground hover:bg-grey-20"
              }`}
            >
              <div className="truncate">{item.label}</div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border px-4 py-3">
        <div className="flex items-center gap-2 text-xs text-muted">
          <span className="inline-block h-2 w-2 rounded-full bg-taimei-green-50"></span>
          v0.1.0 · 组件库建设中
        </div>
      </div>
    </aside>
  );
}
