import { Container } from "@/components/ui/container";
import { categories } from "@/config/categories";
import { CategoryCard } from "./category-card";

export function ToolCategories() {
  return (
    <section className="py-24">
      <Container>
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold">
            Browse by Category
          </h2>
          <p className="mt-4 text-muted-foreground">
            Discover tools organized by category for easy access.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
}