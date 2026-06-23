import { Container } from "@/components/ui/container";

export default function Home() {
  return (
    <section className="py-24">
      <Container>
        <h1 className="text-5xl font-bold tracking-tight">
          🚀 Welcome to ToolForge
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-600">
          50+ powerful online tools for developers, students,
          creators, and businesses.
        </p>
      </Container>
    </section>
  );
}