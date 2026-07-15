import DemoCard from "@/components/ui/DemoCard";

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
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Message Tips
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Result Feedback
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Empty State
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>
      </div>
    </div>
  );
}
