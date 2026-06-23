"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-28">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 blur-3xl" />

      <Container className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold tracking-tight sm:text-6xl"
        >
          50+ Powerful Online Tools
          <br />
          <span className="text-primary">
            Built for Developers, Students & Businesses
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          ToolForge is your all-in-one SaaS platform for PDF tools,
          developer utilities, student calculators, AI generators,
          and productivity tools — fast, secure, and free.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/tools"
            className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Explore Tools
          </Link>

          <Link
            href="/pricing"
            className="rounded-md border px-6 py-3 text-sm font-semibold transition hover:bg-muted"
          >
            View Pricing
          </Link>
        </motion.div>

        {/* Trust Indicator */}
        <div className="mt-12 text-sm text-muted-foreground">
          ⚡ Fast • 🔒 Secure • 🌍 SEO Optimized • 💼 Enterprise Ready
        </div>
      </Container>
    </section>
  );
}