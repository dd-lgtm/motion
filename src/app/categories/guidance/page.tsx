import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

export default function GuidancePage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">引导与提示</h1>
        <p className="text-sm text-muted">
          Tooltip 提示、新手引导、步骤引导 Tour、气泡确认框等辅助交互组件
        </p>
      </div>

      {/* Component sections - placeholders */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Tooltip 文字提示
          </h2>
          <DemoPlaceholder title="Tooltip" description="悬浮提示气泡的出现与消失动画" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Popover 气泡卡片
          </h2>
          <DemoPlaceholder title="Popover" description="气泡卡片的弹出动画与定位过渡" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Tour 引导步骤
          </h2>
          <DemoPlaceholder title="Tour" description="新用户引导流程的高亮、遮罩与步骤切换" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Popconfirm 气泡确认框
          </h2>
          <DemoPlaceholder title="Popconfirm" description="操作确认气泡的弹出与交互动画" />
        </section>
      </div>
    </div>
  );
}
