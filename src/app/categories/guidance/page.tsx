import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

export default function GuidancePage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">引导与提示</h1>
        <p className="text-sm text-muted">
          告知用户信息、操作指引，包括新手引导、消息提示、结果反馈、空状态缺省页等
        </p>
      </div>

      {/* Component sections */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Onboarding
          </h2>
          <DemoPlaceholder
            title="Onboarding"
            description="高亮蒙版、箭头指引浮动、气泡缓慢弹出、循环呼吸闪烁"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Message Tips
          </h2>
          <DemoPlaceholder
            title="Message Tips"
            description="Toast 顶部滑入、弹窗通知从侧边划入、小红点呼吸动效"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Result Feedback
          </h2>
          <DemoPlaceholder
            title="Result Feedback"
            description="成功对勾绘制动画、失败叉号、警告震动、完成礼花/粒子特效"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Empty State
          </h2>
          <DemoPlaceholder
            title="Empty State"
            description="卡通循环动画、缓慢浮动插画、文字渐显引导文案"
          />
        </section>
      </div>
    </div>
  );
}
