import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "@/config/categories";
import { tools } from "@/config/tools";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;

  const found = categories.find(
    (c) => c.slug === category
  );

  if (!found) return {};

  const url = `https://toolforge.com/${found.slug}`;

  return {
    title: `${found.name} | ToolForge`,
    description: found.description,
    openGraph: {
      title: found.name,
      description: found.description,
      url,
      siteName: "ToolForge",
      type: "website",
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;

  const category = categories.find(
    (c) => c.slug === slug
  );

  if (!category) {
    notFound();
  }

  const filteredTools = tools.filter((tool) =>
    category.name
      .toLowerCase()
      .includes(tool.category.toLowerCase())
  );

  return (
    <div className="py-24 px-6">
      <h1 className="text-4xl font-bold">
        {category.name}
      </h1>

      <p className="mt-4 text-gray-600">
        {category.description}
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTools.map((tool) => (
          <Link
            key={tool.id}
            href={`/tools/${tool.slug}`}
            className="rounded-lg border p-6 hover:shadow-md transition"
          >
            <h3 className="font-semibold">
              {tool.name}
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              {tool.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}