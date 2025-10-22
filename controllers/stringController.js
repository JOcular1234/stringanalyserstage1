import crypto from "crypto";
import analyzeString from "../utils/analyzeString.js";
import parseNaturalLanguage from "../utils/naturalLanguageParser.js";

let stringData = []; // in-memory store

// POST /strings
export const analyzeAndCreateString = (req, res) => {
  const { value } = req.body;

  if (!value) {
    return res.status(400).json({ error: "Missing 'value' field" });
  }

  if (typeof value !== "string") {
    return res.status(422).json({ error: "'value' must be a string" });
  }

  const sha256_hash = crypto.createHash("sha256").update(value).digest("hex");
  const existing = stringData.find((s) => s.id === sha256_hash);

  if (existing) {
    return res.status(409).json({ error: "String already exists" });
  }

  const properties = {
    ...analyzeString(value),
    sha256_hash
  };
  const newString = {
    id: sha256_hash,
    value,
    properties,
    created_at: new Date().toISOString(),
  };

  stringData.push(newString);
  res.status(201).json(newString);
};

// GET /strings/:string_value
export const getStringByValue = (req, res) => {
  const { string_value } = req.params;
  const sha256_hash = crypto.createHash("sha256").update(string_value).digest("hex");
  const item = stringData.find((s) => s.id === sha256_hash);

  if (!item) {
    return res.status(404).json({ error: "String not found" });
  }

  res.json(item);
};

// GET /strings (with filters)
export const getAllStrings = (req, res) => {
  let results = [...stringData];
  const { is_palindrome, min_length, max_length, word_count, contains_character } = req.query;

  // Validate query parameters
  if (is_palindrome !== undefined && is_palindrome !== "true" && is_palindrome !== "false") {
    return res.status(400).json({ error: "Invalid value for 'is_palindrome', must be true or false" });
  }
  if (min_length !== undefined && (isNaN(Number(min_length)) || Number(min_length) < 0)) {
    return res.status(400).json({ error: "Invalid value for 'min_length', must be a positive integer" });
  }
  if (max_length !== undefined && (isNaN(Number(max_length)) || Number(max_length) < 0)) {
    return res.status(400).json({ error: "Invalid value for 'max_length', must be a positive integer" });
  }
  if (word_count !== undefined && (isNaN(Number(word_count)) || Number(word_count) < 0)) {
    return res.status(400).json({ error: "Invalid value for 'word_count', must be a positive integer" });
  }
  if (contains_character !== undefined && (typeof contains_character !== "string" || contains_character.length !== 1)) {
    return res.status(400).json({ error: "Invalid value for 'contains_character', must be a single character" });
  }
  if (min_length && max_length && Number(min_length) > Number(max_length)) {
    return res.status(400).json({ error: "Invalid parameters: 'min_length' cannot be greater than 'max_length'" });
  }

  if (is_palindrome !== undefined) {
    results = results.filter(s => s.properties.is_palindrome === (is_palindrome === "true"));
  }
  if (min_length) results = results.filter(s => s.properties.length >= Number(min_length));
  if (max_length) results = results.filter(s => s.properties.length <= Number(max_length));
  if (word_count) results = results.filter(s => s.properties.word_count === Number(word_count));
  if (contains_character) {
    results = results.filter(s => s.value.toLowerCase().includes(contains_character.toLowerCase()));
  }

  res.json({
    data: results,
    count: results.length,
    filters_applied: req.query,
  });
};

// GET /strings/filter-by-natural-language
export const filterByNaturalLanguage = (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ error: "Missing 'query' parameter" });

  try {
    const filters = parseNaturalLanguage(query);
    
    // Check for conflicting filters
    if (filters.min_length && filters.max_length && filters.min_length > filters.max_length) {
      return res.status(422).json({ 
        error: "Query parsed but resulted in conflicting filters: min_length > max_length" 
      });
    }
    
    let results = [...stringData];

    if (filters.is_palindrome !== undefined) {
      results = results.filter(s => s.properties.is_palindrome === filters.is_palindrome);
    }
    if (filters.word_count) {
      results = results.filter(s => s.properties.word_count === filters.word_count);
    }
    if (filters.min_length) {
      results = results.filter(s => s.properties.length >= filters.min_length);
    }
    if (filters.max_length) {
      results = results.filter(s => s.properties.length <= filters.max_length);
    }
    if (filters.contains_character) {
      results = results.filter(s => s.value.includes(filters.contains_character));
    }

    res.json({
      data: results,
      count: results.length,
      interpreted_query: {
        original: query,
        parsed_filters: filters
      }
    });
  } catch (err) {
    res.status(400).json({ error: "Unable to parse natural language query" });
  }
};

// DELETE /strings/:string_value
export const deleteString = (req, res) => {
  const { string_value } = req.params;
  const sha256_hash = crypto.createHash("sha256").update(string_value).digest("hex");
  const index = stringData.findIndex((s) => s.id === sha256_hash);

  if (index === -1) {
    return res.status(404).json({ error: "String not found" });
  }

  stringData.splice(index, 1);
  res.status(204).send();
};

// Cleanup function for testing
export const cleanup = () => {
  stringData = [];
};
