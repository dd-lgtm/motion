import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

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
          <DemoPlaceholder
            title="Breathing"
            description="缓慢放大缩小、透明度循环变化，用于强调未读、重点按钮"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Particles / Glow
          </h2>
          <DemoPlaceholder
            title="Particles / Glow"
            description="支付成功、签到、会员页面星光粒子、渐变流光"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Divider / Decor
          </h2>
          <DemoPlaceholder
            title="Divider / Decor"
            description="分割线缓慢展开、进度填充流动渐变"
          />
        </section>
      </div>
    </div>
  );
}
