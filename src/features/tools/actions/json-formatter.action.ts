"use server";

import { jsonFormatterSchema } from "../schemas/json-formatter.schema";

export async function formatJsonAction(input: string) {
  const validation = jsonFormatterSchema.safeParse({
    input,
  });

  if (!validation.success) {
    return {
      success: false,
      error: validation.error.issues[0].message,
      result: null,
    };
  }

  try {
    const parsed = JSON.parse(input);

    return {
      success: true,
      result: JSON.stringify(parsed, null, 2),
      error: null,
    };
  } catch {
    return {
      success: false,
      result: null,
      error: "Invalid JSON format",
    };
  }
}