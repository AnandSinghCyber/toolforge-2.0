import { Hero } from "@/features/marketing/components/hero";
import { PopularTools } from "@/features/marketing/components/popular-tools";
import { ToolCategories } from "@/features/marketing/components/tool-categories";

export default function Home() {
  return (
    <>
      <Hero />
      <PopularTools />
      <ToolCategories />
    </>
  );
}