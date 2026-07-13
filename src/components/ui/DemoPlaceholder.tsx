interface DemoPlaceholderProps {
  title?: string;
  description?: string;
}

export default function DemoPlaceholder({
  title = "组件演示区",
  description = "动效组件 Demo 将在此处展示",
}: DemoPlaceholderProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-card-border bg-grey-10 p-12 text-center">
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-accent-bg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-accent"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h4 className="mb-1 text-sm font-medium text-foreground">{title}</h4>
      <p className="text-sm text-muted">{description}</p>
    </div>
  );
}
