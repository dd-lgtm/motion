import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

export default function ScrollListPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">内容滚动与列表动效</h1>
        <p className="text-sm text-muted">
          列表加载、滚动视差、吸顶悬浮、下拉上拉刷新等滚动相关交互动效
        </p>
      </div>

      {/* Component sections */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            List Loading
          </h2>
          <DemoPlaceholder
            title="List Loading"
            description="列表项从上到下依次延迟浮现、卡片逐个滑入"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Scroll Parallax
          </h2>
          <DemoPlaceholder
            title="Scroll Parallax"
            description="头部图片随滚动缩放、背景分层慢速移动"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Sticky / Float
          </h2>
          <DemoPlaceholder
            title="Sticky / Float"
            description="导航栏滚动渐变、顶部栏压缩变形、按钮悬浮跟随"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Pull Refresh
          </h2>
          <DemoPlaceholder
            title="Pull Refresh"
            description="指示器旋转、拉伸回弹、释放加载回弹动效"
          />
        </section>
      </div>
    </div>
  );
}
