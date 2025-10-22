import parseNaturalLanguage from '../utils/naturalLanguageParser.js';

describe('parseNaturalLanguage', () => {
  test('should parse palindromic query', () => {
    const filters = parseNaturalLanguage('palindromic');
    expect(filters.is_palindrome).toBe(true);
  });

  test('should parse single word query', () => {
    const filters = parseNaturalLanguage('single word');
    expect(filters.word_count).toBe(1);
  });

  test('should parse longer than query', () => {
    const filters = parseNaturalLanguage('longer than 5');
    expect(filters.min_length).toBe(6);
  });

  test('should parse longer than query with different numbers', () => {
    const filters1 = parseNaturalLanguage('longer than 10');
    expect(filters1.min_length).toBe(11);
    
    const filters2 = parseNaturalLanguage('longer than 0');
    expect(filters2.min_length).toBe(1);
  });

  test('should parse containing letter query', () => {
    const filters = parseNaturalLanguage('containing the letter a');
    expect(filters.contains_character).toBe('a');
  });

  test('should parse containing first vowel query', () => {
    const filters = parseNaturalLanguage('containing the first vowel');
    expect(filters.contains_character).toBe('a');
  });

  test('should parse combined queries', () => {
    const filters = parseNaturalLanguage('palindromic single word');
    expect(filters.is_palindrome).toBe(true);
    expect(filters.word_count).toBe(1);
  });

  test('should parse complex combined query', () => {
    const filters = parseNaturalLanguage('palindromic single word longer than 5 containing the letter e');
    expect(filters.is_palindrome).toBe(true);
    expect(filters.word_count).toBe(1);
    expect(filters.min_length).toBe(6);
    expect(filters.contains_character).toBe('e');
  });

  test('should be case-insensitive', () => {
    const filters1 = parseNaturalLanguage('PALINDROMIC');
    expect(filters1.is_palindrome).toBe(true);
    
    const filters2 = parseNaturalLanguage('Single Word');
    expect(filters2.word_count).toBe(1);
  });

  test('should throw error for unparseable query', () => {
    expect(() => parseNaturalLanguage('gibberish')).toThrow('No filters matched');
  });

  test('should throw error for empty query', () => {
    expect(() => parseNaturalLanguage('')).toThrow('No filters matched');
  });

  test('should throw error for query with no matching patterns', () => {
    expect(() => parseNaturalLanguage('show me something')).toThrow('No filters matched');
  });

  test('should handle longer than without number', () => {
    const filters = parseNaturalLanguage('longer than abc');
    // Should not match the pattern, so should throw or not include min_length
    expect(filters.min_length).toBeUndefined();
    // But other patterns might match
  });

  test('should handle containing letter with invalid character', () => {
    const filters = parseNaturalLanguage('containing the letter 1');
    // Should not match the pattern
    expect(filters.contains_character).toBeUndefined();
  });
});
