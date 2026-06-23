import { Container } from "@/components/ui/container";
import { tools } from "@/config/tools";
import { ToolCard } from "@/features/tools/components/tool-card";

export function PopularTools() {
  return (
    <section className="py-24 bg-muted/40">
      <Container>
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold">
            Popular Online Tools
          </h2>
          <p className="mt-4 text-muted-foreground">
            Explore our most used tools across different categories.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </Container>
    </section>
  );
}