import CodeBlock from "@/components/ui/CodeBlock";

interface DemoCardProps {
  code: string;
  children: React.ReactNode;
  language?: string;
}

export default function DemoCard({
  code,
  children,
  language = "tsx",
}: DemoCardProps) {
  return (
    <div className="grid grid-cols-2 gap-0 overflow-hidden rounded-xl border border-card-border">
      {/* Left: Code */}
      <div className="border-r border-card-border">
        <CodeBlock code={code} language={language} />
      </div>

      {/* Right: Demo */}
      <div className="flex items-center justify-center bg-white p-8">
        {children}
      </div>
    </div>
  );
}
