import DemoCard from "@/components/ui/DemoCard";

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
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Modal / Overlay
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Module Reveal
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Route Transition
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>
      </div>
    </div>
  );
}
