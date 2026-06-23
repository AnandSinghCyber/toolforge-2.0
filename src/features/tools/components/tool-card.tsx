import Link from "next/link";
import { Tool } from "@/types/tool";

interface ToolCardProps {
  tool: Tool;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group rounded-xl border bg-background p-6 transition hover:shadow-md hover:-translate-y-1"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold group-hover:text-primary">
          {tool.name}
        </h3>
        {tool.isPremium && (
          <span className="text-xs font-medium text-primary">
            PRO
          </span>
        )}
      </div>

      <p className="mt-3 text-sm text-muted-foreground">
        {tool.description}
      </p>

      <div className="mt-4 text-xs text-muted-foreground">
        {tool.category}
      </div>
    </Link>
  );
}