import Link from "next/link";

interface CategoryCardProps {
  title: string;
  description: string;
  href: string;
  count?: number;
}

export default function CategoryCard({
  title,
  description,
  href,
  count = 0,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col rounded-xl border border-card-border bg-card-bg p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-0.5"
    >
      {/* Content */}
      <h3 className="mb-1.5 text-base font-semibold text-foreground">
        {title}
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-muted">{description}</p>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between">
        <span className="inline-flex items-center rounded-full bg-accent-bg px-2.5 py-0.5 text-xs font-medium text-accent">
          {count} 个组件
        </span>
        <span className="text-sm text-muted transition-colors group-hover:text-accent">
          查看 →
        </span>
      </div>
    </Link>
  );
}
