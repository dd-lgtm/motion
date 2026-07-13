import DemoPlaceholder from "@/components/ui/DemoPlaceholder";

export default function MicroInteractionPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">组件微交互</h1>
        <p className="text-sm text-muted">
          细节轻量化动效，提升质感，包括卡片悬浮、图标形变、数字滚动、标签选择等
        </p>
      </div>

      {/* Component sections */}
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Card Hover
          </h2>
          <DemoPlaceholder
            title="Card Hover"
            description="鼠标/触摸上浮、阴影加深、轻微旋转、边框发光"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Icon Animation
          </h2>
          <DemoPlaceholder
            title="Icon Animation"
            description="切换图标形变（菜单→关闭、收藏空心→实心）、图标循环呼吸"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Number Animation
          </h2>
          <DemoPlaceholder
            title="Number Animation"
            description="数值滚动增长、金额数字跳动、倒计时递减动画"
          />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Tag / Select
          </h2>
          <DemoPlaceholder
            title="Tag / Select"
            description="标签滑动选中、色块平滑填充、选项轻微偏移高亮"
          />
        </section>
      </div>
    </div>
  );
}
