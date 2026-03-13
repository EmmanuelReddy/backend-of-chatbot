export function detectProblem(message) {
  const text = message.toLowerCase();

  if (text.includes("anxiety") || text.includes("worried")) {
    return "anxiety";
  }

  if (text.includes("depressed") || text.includes("sad")) {
    return "depression";
  }

  if (text.includes("stress")) {
    return "stress";
  }

  return "general mental support";
}
