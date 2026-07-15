import CodeBlock from "@/components/ui/CodeBlock";

interface DemoCardProps {
  code: string;
  children?: React.ReactNode;
  language?: string;
  label?: string;
}

export default function DemoCard({
  code,
  children,
  language = "tsx",
  label,
}: DemoCardProps) {
  return (
    <div className="grid grid-cols-2 gap-0 overflow-hidden rounded-xl border border-card-border">
      {/* Left: Code */}
      <div className="border-r border-card-border">
        <CodeBlock code={code} language={language} />
      </div>

      {/* Right: Demo */}
      <div className="flex flex-col bg-card-bg">
        {label && (
          <div className="flex items-center border-b border-card-border px-4 py-2">
            <span className="text-xs text-muted">{label}</span>
          </div>
        )}
        <div className="flex flex-1 items-center justify-center p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
