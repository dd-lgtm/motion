import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

export default function DecorationPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">装饰与氛围动效</h1>
        <p className="text-sm text-muted">
          背景渐变、粒子效果、光影动画、数据可视化装饰等氛围渲染效果
        </p>
      </div>

      {/* Component sections - placeholders */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Gradient Background 渐变背景
          </h2>
          <DemoPlaceholder title="Gradient Background" description="动态渐变、流光背景、Mesh 渐变" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Particles 粒子效果
          </h2>
          <DemoPlaceholder title="Particles" description="粒子系统、鼠标跟随粒子、爆炸粒子" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Glow & Light 光影效果
          </h2>
          <DemoPlaceholder title="Glow & Light" description="光晕、光线追踪模拟、霓虹发光效果" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Morphing 变形动画
          </h2>
          <DemoPlaceholder title="Morphing" description="SVG 路径变形、形状过渡、Lottie 动画集成" />
        </section>
      </div>
    </div>
  );
}
