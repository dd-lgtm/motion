import DemoCard from "@/components/ui/DemoCard";

export default function MicroInteractionPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">组件微交互</h1>
        <p className="text-sm text-muted">
          细节轻量化动效，提升质感，包括卡片悬浮、图标形变、数字滚动、标签选择等
        </p>
      </div>

      {/* Component sections */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Card Hover
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Icon Animation
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Number Animation
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Tag / Select
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>
      </div>
    </div>
  );
}
