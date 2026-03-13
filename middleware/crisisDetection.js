export const crisisKeywords = [
  "suicide",
  "kill myself",
  "end my life",
  "i want to die",
  "can't live anymore",
  "hopeless",
  "no reason to live",
];

export function detectCrisis(message) {
  const text = message.toLowerCase();

  return crisisKeywords.some((word) => text.includes(word));
}
