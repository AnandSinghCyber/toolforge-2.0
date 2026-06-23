import { tools } from "@/config/tools";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { JsonFormatterTool } from "@/features/tools/components/json-formatter-tool";
interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;

  const tool = tools.find((t) => t.slug === slug);

  if (!tool) {
    return {};
  }

  const url = `https://toolforge.com/tools/${tool.slug}`;

  return {
    title: `${tool.name} | ToolForge`,
    description: tool.description,
    openGraph: {
      title: tool.name,
      description: tool.description,
      url,
      siteName: "ToolForge",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tool.name,
      description: tool.description,
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;

  const tool = tools.find((t) => t.slug === slug);

  if (!tool) {
    notFound();
  }

  return (
    <div className="py-24 px-6">
      <h1 className="text-4xl font-bold">{tool.name}</h1>

      <p className="mt-4 text-muted-foreground">{tool.description}</p>

      <div className="mt-12 border rounded-xl p-6">
        {tool.slug === "json-formatter" && <JsonFormatterTool />}
      </div>
    </div>
  );
}
