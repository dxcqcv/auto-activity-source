export default function LimitWords(words, limit) {
  if (typeof words !== "string") words = `${words}`;
  if (typeof limit !== "number") limit = parseInt(limit, 10);
  if (limit !== limit) return words.trim();
  return words.trim().substr(0, limit);
}
