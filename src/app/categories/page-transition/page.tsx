import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

export default function PageTransitionPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">页面过渡</h1>
        <p className="text-sm text-muted">
          路由切换动画、展开收起、弹窗出入场、Tab 切换等页面级过渡效果
        </p>
      </div>

      {/* Component sections - placeholders */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Route Transition 路由切换
          </h2>
          <DemoPlaceholder title="Route Transition" description="页面路由切换时的淡入淡出、滑动过渡" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Modal / Drawer 弹窗与抽屉
          </h2>
          <DemoPlaceholder title="Modal / Drawer" description="弹窗、抽屉、侧边面板的出入场动画" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Collapse 展开收起
          </h2>
          <DemoPlaceholder title="Collapse" description="手风琴、折叠面板的高度动画" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Tabs 标签切换
          </h2>
          <DemoPlaceholder title="Tabs" description="标签页切换的内容滑动与指示器动画" />
        </section>
      </div>
    </div>
  );
}
