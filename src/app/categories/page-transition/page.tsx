import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

export default function PageTransitionPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">页面过渡</h1>
        <p className="text-sm text-muted">
          页面、弹窗、模块切换时的过渡动画，包括页面转场、弹窗浮层、模块显隐、路由切换等
        </p>
      </div>

      {/* Component sections */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Page Transition
          </h2>
          <DemoPlaceholder
            title="Page Transition"
            description="左右滑页、上下推拉、淡入淡出、缩放进入、翻转、立方体切换、蒙层渐显"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Modal / Overlay
          </h2>
          <DemoPlaceholder
            title="Modal / Overlay"
            description="底部弹出、居中缩放弹出、侧边抽屉滑入、蒙层淡黑、关闭反向退场"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Module Reveal
          </h2>
          <DemoPlaceholder
            title="Module Reveal"
            description="展开/收起折叠面板、下拉菜单滑出、卡片悬浮展开、抽屉侧边滑动"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Route Transition
          </h2>
          <DemoPlaceholder
            title="Route Transition"
            description="页面共享元素过渡（Hero 动效）、元素跨页面连贯位移"
          />
        </section>
      </div>
    </div>
  );
}
