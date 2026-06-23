import { z } from "zod";

export const jsonFormatterSchema = z.object({
  input: z.string().min(1, "JSON input is required"),
});

export type JsonFormatterInput =
  z.infer<typeof jsonFormatterSchema>;