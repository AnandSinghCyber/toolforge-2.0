"use client";

import { useState, useTransition } from "react";
import { formatJsonAction } from "../actions/json-formatter.action";

export function JsonFormatterTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleFormat() {
    startTransition(async () => {
      const result = await formatJsonAction(input);

      if (!result.success) {
        setError(result.error);
        setOutput("");
        return;
      }

      setError(null);
      setOutput(result.result || "");
    });
  }

  return (
    <div className="mt-12 space-y-6">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your JSON here..."
        className="w-full min-h-[200px] rounded-lg border p-4 text-sm font-mono"
      />

      <button
        onClick={handleFormat}
        disabled={isPending}
        className="rounded-md bg-primary px-6 py-2 text-primary-foreground disabled:opacity-50"
      >
        {isPending ? "Formatting..." : "Format JSON"}
      </button>

      {error && (
        <div className="rounded-md bg-red-500/10 p-4 text-sm text-red-500">
          {error}
        </div>
      )}

      {output && (
        <pre className="overflow-auto rounded-lg bg-muted p-4 text-sm">
          {output}
        </pre>
      )}
    </div>
  );
}