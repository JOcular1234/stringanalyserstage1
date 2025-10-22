import analyzeString from '../utils/analyzeString.js';

describe('analyzeString', () => {
  test('should correctly analyze a palindrome', () => {
    const result = analyzeString('racecar');
    expect(result.is_palindrome).toBe(true);
    expect(result.length).toBe(7);
    expect(result.word_count).toBe(1);
    expect(result.unique_characters).toBe(4);
  });

  test('should correctly analyze a non-palindrome', () => {
    const result = analyzeString('hello');
    expect(result.is_palindrome).toBe(false);
    expect(result.length).toBe(5);
    expect(result.word_count).toBe(1);
  });

  test('should correctly analyze a multi-word string', () => {
    const result = analyzeString('hello world');
    expect(result.is_palindrome).toBe(false);
    expect(result.length).toBe(11);
    expect(result.word_count).toBe(2);
  });

  test('should count unique characters correctly', () => {
    const result = analyzeString('aaa');
    expect(result.unique_characters).toBe(1);
    
    const result2 = analyzeString('abc');
    expect(result2.unique_characters).toBe(3);
  });

  test('should generate character frequency map', () => {
    const result = analyzeString('hello');
    expect(result.character_frequency_map.l).toBe(2);
    expect(result.character_frequency_map.h).toBe(1);
    expect(result.character_frequency_map.e).toBe(1);
    expect(result.character_frequency_map.o).toBe(1);
  });

  test('should exclude spaces from character frequency', () => {
    const result = analyzeString('hello world');
    expect(result.character_frequency_map[' ']).toBeUndefined();
  });

  test('should handle empty strings', () => {
    const result = analyzeString('');
    expect(result.length).toBe(0);
    expect(result.is_palindrome).toBe(true); // Empty string is palindrome
    expect(result.word_count).toBe(1); // split behavior
    expect(result.unique_characters).toBe(0);
  });

  test('should handle single character', () => {
    const result = analyzeString('a');
    expect(result.is_palindrome).toBe(true);
    expect(result.length).toBe(1);
    expect(result.unique_characters).toBe(1);
  });

  test('should be case-insensitive for palindrome check', () => {
    const result = analyzeString('RaceCar');
    expect(result.is_palindrome).toBe(true);
  });

  test('should count words correctly with multiple spaces', () => {
    const result = analyzeString('hello    world');
    expect(result.word_count).toBe(2);
  });

  test('should include sha256_hash in properties', () => {
    const result = analyzeString('test');
    expect(result).toHaveProperty('sha256_hash');
    expect(typeof result.sha256_hash).toBe('string');
  });
});
