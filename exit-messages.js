export const crypticSass = [
  "The orb has spoken.",
  "May the bugs be ever in your favor.",
  "That’s what the vibes say, anyway.",
  "Response generated. Interpret wisely.",
  "Caution: emotional side effects may apply.",
];

export default function message() {
  return crypticSass[Math.floor(Math.random() * crypticSass.length)];
}
