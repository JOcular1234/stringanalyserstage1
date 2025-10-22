export default function parseNaturalLanguage(query) {
  const q = query.toLowerCase();
  const filters = {};

  if (q.includes("palindromic")) filters.is_palindrome = true;
  if (q.includes("single word")) filters.word_count = 1;
  if (q.includes("longer than")) {
    const match = q.match(/longer than (\d+)/);
    if (match) filters.min_length = parseInt(match[1]) + 1;
  }
  if (q.includes("containing the letter")) {
    const match = q.match(/containing the letter ([a-z])/);
    if (match) filters.contains_character = match[1];
  }
  if (q.includes("containing the first vowel")) {
    filters.contains_character = "a";
  }

  if (Object.keys(filters).length === 0) {
    throw new Error("No filters matched");
  }

  return filters;
}
