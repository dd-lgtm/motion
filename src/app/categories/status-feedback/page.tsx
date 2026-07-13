import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

export default function StatusFeedbackPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">状态反馈</h1>
        <p className="text-sm text-muted">
          加载动画、成功提示、错误反馈、进度条、骨架屏等用户操作状态反馈组件
        </p>
      </div>

      {/* Component sections - placeholders */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Loading 加载动画
          </h2>
          <DemoPlaceholder title="Loading 加载动画" description="Spinner、骨架屏、全局加载条等" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Message 消息提示
          </h2>
          <DemoPlaceholder title="Message 消息提示" description="成功、警告、错误、信息提示动画" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Progress 进度条
          </h2>
          <DemoPlaceholder title="Progress 进度条" description="线性进度条、环形进度条、步骤进度" />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Notification 通知
          </h2>
          <DemoPlaceholder title="Notification 通知" description="系统通知、弹窗通知的出入场动画" />
        </section>
      </div>
    </div>
  );
}
