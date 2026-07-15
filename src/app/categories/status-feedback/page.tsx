import DemoCard from "@/components/ui/DemoCard";
import ClickBounceButton from "@/components/demos/ClickBounceButton";
import ColorChangeButton from "@/components/demos/ColorChangeButton";
import ThinkingAnimation from "@/components/demos/ThinkingAnimation";
import AILoadingAnimation from "@/components/demos/AILoadingAnimation";
import ToggleButton from "@/components/demos/ToggleButton";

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
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted">Bounce</h3>
              <ClickBounceButton />
            </div>
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted">
                Color Change
              </h3>
              <ColorChangeButton />
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Loading
          </h2>
          <div className="space-y-6">
            <ThinkingAnimation />
            <AILoadingAnimation />
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Switch / Toggle
          </h2>
          <div className="space-y-6">
            <ToggleButton />
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Input Feedback
          </h2>
          <DemoCard code="">
          </DemoCard>
        </section>
      </div>
    </div>
  );
}
