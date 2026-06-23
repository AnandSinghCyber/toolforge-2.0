import Link from "next/link";
import { Category } from "@/types/category";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/${category.slug}`}
      className="group rounded-xl border bg-background p-6 transition hover:shadow-md hover:-translate-y-1"
    >
      <h3 className="text-lg font-semibold group-hover:text-primary">
        {category.name}
      </h3>

      <p className="mt-3 text-sm text-muted-foreground">
        {category.description}
      </p>
    </Link>
  );
}