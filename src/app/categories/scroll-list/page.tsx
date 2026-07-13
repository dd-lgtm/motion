import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

export default function ScrollListPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">内容滚动与列表动效</h1>
        <p className="text-sm text-muted">
          虚拟滚动、无限滚动、懒加载入场、瀑布流动画、拖拽排序等列表交互
        </p>
      </div>

      {/* Component sections - placeholders */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Scroll Reveal 滚动揭示
          </h2>
          <DemoPlaceholder title="Scroll Reveal" description="元素进入视口时的渐显、滑动入场动画" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            List Transition 列表过渡
          </h2>
          <DemoPlaceholder title="List Transition" description="列表项增删、排序变化时的 FLIP 动画" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Infinite Scroll 无限滚动
          </h2>
          <DemoPlaceholder title="Infinite Scroll" description="无限滚动加载的过渡与占位动画" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Drag Sort 拖拽排序
          </h2>
          <DemoPlaceholder title="Drag Sort" description="拖拽排序的位移过渡与释放回弹" />
        </section>
      </div>
    </div>
  );
}
