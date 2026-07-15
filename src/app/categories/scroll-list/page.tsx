import DemoCard from "@/components/ui/DemoCard";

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
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Scroll Parallax
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Sticky / Float
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Pull Refresh
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>
      </div>
    </div>
  );
}
