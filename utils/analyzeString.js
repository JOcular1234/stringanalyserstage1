export default function analyzeString(value) {
  const lower = value.toLowerCase();
  const reversed = lower.split("").reverse().join("");
  const is_palindrome = lower === reversed;
  const unique_chars = new Set(lower.replace(/\s/g, "")).size;
  const word_count = value.trim().split(/\s+/).length;
  const length = value.length;

  const freq_map = {};
  for (let char of lower) {
    if (char !== " ") {
      freq_map[char] = (freq_map[char] || 0) + 1;
    }
  }

  return {
    length,
    is_palindrome,
    unique_characters: unique_chars,
    word_count,
    character_frequency_map: freq_map,
  };
}
