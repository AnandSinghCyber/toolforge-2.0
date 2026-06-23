export function formatJson(input: string) {
  try {
    const parsed = JSON.parse(input);

    return {
      success: true,
      result: JSON.stringify(parsed, null, 2),
      error: null,
    };
  } catch (error) {
    return {
      success: false,
      result: null,
      error: "Invalid JSON format",
    };
  }
}