import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

export default function MicroInteractionPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">组件微交互</h1>
        <p className="text-sm text-muted">
          按钮点击、输入框聚焦、卡片悬浮、开关切换等基础组件的细腻微交互
        </p>
      </div>

      {/* Component sections - placeholders */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Button 按钮交互
          </h2>
          <DemoPlaceholder title="Button" description="按钮点击涟漪、悬浮缩放、加载态等微交互" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Input 输入框交互
          </h2>
          <DemoPlaceholder title="Input" description="聚焦边框动画、标签浮动、验证反馈" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Switch 开关切换
          </h2>
          <DemoPlaceholder title="Switch" description="开关滑动的弹性过渡与状态指示" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Card 卡片交互
          </h2>
          <DemoPlaceholder title="Card" description="悬浮抬升、3D 倾斜、边框光效等卡片交互" />
        </section>
      </div>
    </div>
  );
}
