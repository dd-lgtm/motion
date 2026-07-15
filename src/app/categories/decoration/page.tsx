import DemoCard from "@/components/ui/DemoCard";

export default function DecorationPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">装饰与氛围动效</h1>
        <p className="text-sm text-muted">
          辅助视觉渲染，不干扰操作，包括呼吸动效、粒子流光、分割装饰等氛围效果
        </p>
      </div>

      {/* Component sections */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Breathing
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Particles / Glow
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Divider / Decor
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>
      </div>
    </div>
  );
}
