import DemoPlaceholder from "@/components/ui/DemoPlaceholder";
import ClickBounceButton from "@/components/demos/ClickBounceButton";

export default function StatusFeedbackPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">状态反馈</h1>
        <p className="text-sm text-muted">
          用户操作即时反馈，包括点击按压、加载动画、开关切换、输入反馈等交互状态动效
        </p>
      </div>

      {/* Component sections */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Click / Press
          </h2>
          <ClickBounceButton />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Loading
          </h2>
          <DemoPlaceholder
            title="Loading"
            description="环形加载、进度条、骨架屏、点状跳动、文字逐字浮现、下拉刷新动画"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Switch / Toggle
          </h2>
          <DemoPlaceholder
            title="Switch / Toggle"
            description="滑块拨动、复选框勾选动画、开关渐变过渡、单选框填充动效"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Input Feedback
          </h2>
          <DemoPlaceholder
            title="Input Feedback"
            description="输入框聚焦上浮、光标闪烁、输入文字渐显、错误抖动、成功对勾动画"
          />
        </section>
      </div>
    </div>
  );
}
