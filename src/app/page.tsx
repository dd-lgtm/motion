import CategoryCard from "@/components/ui/CategoryCard";

const categories = [
  {
    title: "状态反馈",
    description: "加载动画、成功提示、错误反馈、进度条、骨架屏等用户操作状态反馈组件",
    href: "/categories/status-feedback",
    count: 0,
  },
  {
    title: "页面过渡",
    description: "路由切换动画、展开收起、弹窗出入场、Tab 切换等页面级过渡效果",
    href: "/categories/page-transition",
    count: 0,
  },
  {
    title: "引导与提示",
    description: "Tooltip 提示、新手引导、步骤引导 Tour、气泡确认框等辅助交互组件",
    href: "/categories/guidance",
    count: 0,
  },
  {
    title: "内容滚动与列表动效",
    description: "虚拟滚动、无限滚动、懒加载入场、瀑布流动画、拖拽排序等列表交互",
    href: "/categories/scroll-list",
    count: 0,
  },
  {
    title: "组件微交互",
    description: "按钮点击、输入框聚焦、卡片悬浮、开关切换等基础组件的细腻微交互",
    href: "/categories/micro-interaction",
    count: 0,
  },
  {
    title: "装饰与氛围动效",
    description: "背景渐变、粒子效果、光影动画、数据可视化装饰等氛围渲染效果",
    href: "/categories/decoration",
    count: 0,
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Hero section */}
      <section className="mb-12">
        <div className="rounded-2xl border border-card-border bg-card-bg p-10 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-accent-bg blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-taimei-brand-blue-20 blur-3xl" />

          <div className="relative">
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground">
              Motion UI
            </h1>
            <p className="mb-2 text-lg text-accent font-medium">
              为现代 Web 应用打造的动效组件库
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-muted">
              基于 Next.js + TypeScript + Tailwind CSS，提供 6 大分类的交互动效组件。
              每个组件都经过精心设计，开箱即用，帮助开发者快速构建富有表现力的用户界面。
            </p>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center gap-2 rounded-full bg-accent-bg px-4 py-2 text-sm text-accent">
                <span className="inline-block h-2 w-2 rounded-full bg-accent" />
                React 19
              </div>
              <div className="flex items-center gap-2 rounded-full bg-accent-bg px-4 py-2 text-sm text-accent">
                <span className="inline-block h-2 w-2 rounded-full bg-accent" />
                TypeScript
              </div>
              <div className="flex items-center gap-2 rounded-full bg-accent-bg px-4 py-2 text-sm text-accent">
                <span className="inline-block h-2 w-2 rounded-full bg-accent" />
                Tailwind CSS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mb-10 grid grid-cols-4 gap-4">
        {[
          { label: "动效分类", value: "6" },
          { label: "组件总数", value: "0" },
          { label: "代码演示", value: "0" },
          { label: "文档覆盖", value: "0%" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-card-border bg-card-bg p-4 text-center"
          >
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <div className="mt-1 text-xs text-muted">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Category grid */}
      <section>
        <h2 className="mb-5 text-lg font-semibold text-foreground">动效分类</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.href} {...cat} />
          ))}
        </div>
      </section>
    </div>
  );
}
