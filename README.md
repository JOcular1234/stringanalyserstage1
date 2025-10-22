# String Analyzer API - Stage 1

A RESTful API service for analyzing and storing string data with comprehensive metadata extraction and natural language query support.

## Features

- **String Analysis**: Automatically extracts string properties including length, palindrome detection, character frequency, word count, and unique characters
- **SHA-256 Hashing**: Each string is uniquely identified using SHA-256 hashing
- **In-Memory Storage**: Fast, lightweight data storage for analyzed strings
- **Advanced Filtering**: Filter strings using multiple query parameters
- **Natural Language Queries**: Query strings using human-readable natural language
- **RESTful API**: Clean, standard HTTP methods and status codes
- **Input Validation**: Comprehensive validation and error handling

## Table of Contents

- [Installation](#installation)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Examples](#examples)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Technical Details](#technical-details)

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd stringanalyserstage1

# Install dependencies
npm install

# Start the server
node server.js

# Or use nodemon for development
npx nodemon server.js
```

The server will start on `http://localhost:3000` by default.

## Getting Started

### Quick Example

```bash
# 1. Create and analyze a string
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{"value": "racecar"}'

# Response:
{
  "id": "cb1ad2119d8fafb69566510ee712661f9f14b83385006a0d8d8f8cb6a7e1cf88",
  "value": "racecar",
  "properties": {
    "length": 7,
    "is_palindrome": true,
    "unique_characters": 4,
    "word_count": 1,
    "character_frequency_map": {
      "r": 2,
      "a": 2,
      "c": 2,
      "e": 1
    },
    "sha256_hash": "cb1ad2119d8fafb69566510ee712661f9f14b83385006a0d8d8f8cb6a7e1cf88"
  },
  "created_at": "2025-10-22T10:32:15.123Z"
}

# 2. Get all strings
curl http://localhost:3000/strings

# 3. Filter palindromes
curl "http://localhost:3000/strings?is_palindrome=true"

# 4. Natural language query
curl "http://localhost:3000/strings/filter-by-natural-language?query=palindromic%20single%20word"
```

## API Documentation

### Base URL

```
http://localhost:3000
```

### Endpoints

#### 1. Create and Analyze String

Creates a new string entry with automatically generated analysis properties.

**Endpoint**: `POST /strings`

**Request Body**:
```json
{
  "value": "string to analyze"
}
```

**Response**: `201 Created`
```json
{
  "id": "sha256_hash",
  "value": "string to analyze",
  "properties": {
    "length": 17,
    "is_palindrome": false,
    "unique_characters": 13,
    "word_count": 3,
    "character_frequency_map": {
      "s": 2,
      "t": 3,
      "r": 2,
      ...
    },
    "sha256_hash": "..."
  },
  "created_at": "2025-10-22T10:32:15.123Z"
}
```

**Error Responses**:
- `400 Bad Request`: Missing 'value' field
- `422 Unprocessable Entity`: 'value' is not a string
- `409 Conflict`: String already exists

---

#### 2. Get All Strings (with Filters)

Retrieves all stored strings with optional filtering.

**Endpoint**: `GET /strings`

**Query Parameters**:

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `is_palindrome` | boolean | Filter by palindrome status | `true` or `false` |
| `min_length` | integer | Minimum string length | `5` |
| `max_length` | integer | Maximum string length | `20` |
| `word_count` | integer | Exact word count | `3` |
| `contains_character` | string | Single character to search for | `a` |

**Examples**:
```bash
# Get all palindromes
GET /strings?is_palindrome=true

# Get strings with length between 5 and 10
GET /strings?min_length=5&max_length=10

# Get single-word strings containing 'a'
GET /strings?word_count=1&contains_character=a

# Combine multiple filters
GET /strings?is_palindrome=true&min_length=5&contains_character=e
```

**Response**: `200 OK`
```json
{
  "data": [
    {
      "id": "...",
      "value": "...",
      "properties": {...},
      "created_at": "..."
    }
  ],
  "count": 1,
  "filters_applied": {
    "is_palindrome": "true",
    "min_length": "5"
  }
}
```

**Error Responses**:
- `400 Bad Request`: Invalid query parameters

---

#### 3. Get String by Value

Retrieves a specific string by its value.

**Endpoint**: `GET /strings/:string_value`

**Example**:
```bash
GET /strings/racecar
```

**Response**: `200 OK`
```json
{
  "id": "cb1ad2119d8fafb69566510ee712661f9f14b83385006a0d8d8f8cb6a7e1cf88",
  "value": "racecar",
  "properties": {...},
  "created_at": "2025-10-22T10:32:15.123Z"
}
```

**Error Responses**:
- `404 Not Found`: String not found

---

#### 4. Filter by Natural Language

Query strings using natural language descriptions.

**Endpoint**: `GET /strings/filter-by-natural-language`

**Query Parameters**:

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `query` | string | Natural language query | Yes |

**Supported Patterns**:

| Pattern | Description | Example |
|---------|-------------|---------|
| `palindromic` | Filters palindromes | `"palindromic"` |
| `single word` | Single word strings | `"single word"` |
| `longer than X` | Minimum length X+1 | `"longer than 5"` |
| `containing the letter X` | Contains character X | `"containing the letter a"` |
| `containing the first vowel` | Contains 'a' | `"containing the first vowel"` |

**Examples**:
```bash
# Find palindromic single words
GET /strings/filter-by-natural-language?query=palindromic single word

# Find strings longer than 10 characters containing 'e'
GET /strings/filter-by-natural-language?query=longer than 10 containing the letter e

# Find single word strings with first vowel
GET /strings/filter-by-natural-language?query=single word containing the first vowel
```

**Response**: `200 OK`
```json
{
  "data": [...],
  "count": 2,
  "interpreted_query": {
    "original": "palindromic single word",
    "parsed_filters": {
      "is_palindrome": true,
      "word_count": 1
    }
  }
}
```

**Error Responses**:
- `400 Bad Request`: Missing 'query' parameter or unable to parse query
- `422 Unprocessable Entity`: Query parsed but resulted in conflicting filters

---

#### 5. Delete String

Deletes a string by its value.

**Endpoint**: `DELETE /strings/:string_value`

**Example**:
```bash
DELETE /strings/racecar
```

**Response**: `204 No Content`

**Error Responses**:
- `404 Not Found`: String not found

---

#### 6. Root Endpoint

Health check endpoint.

**Endpoint**: `GET /`

**Response**: `200 OK`
```json
{
  "message": "String Analyzer API - Stage 1"
}
```

## Examples

### Example 1: Analyzing Multiple Strings

```bash
# Add multiple strings
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "racecar"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "hello world"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "noon"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "programming"}'

# Get all palindromes
curl "http://localhost:3000/strings?is_palindrome=true"
# Returns: racecar, noon

# Get strings with 2 words
curl "http://localhost:3000/strings?word_count=2"
# Returns: hello world
```

### Example 2: Natural Language Queries

```bash
# Find palindromic single words
curl "http://localhost:3000/strings/filter-by-natural-language?query=palindromic%20single%20word"
# Returns: racecar, noon

# Find strings longer than 5 characters
curl "http://localhost:3000/strings/filter-by-natural-language?query=longer%20than%205"
# Returns: racecar, hello world, programming
```

### Example 3: Character Frequency Analysis

```bash
# Create a string
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "mississippi"}'

# Get the string to see character frequency
curl http://localhost:3000/strings/mississippi

# Response shows:
{
  "properties": {
    "character_frequency_map": {
      "m": 1,
      "i": 4,
      "s": 4,
      "p": 2
    },
    ...
  }
}
```

## Testing

### Manual Testing

Use the provided examples above or test with tools like:
- **cURL**: Command-line testing
- **Postman**: GUI-based API testing
- **HTTPie**: User-friendly command-line HTTP client

### Test Cases

#### Unit Tests (Recommended Setup)

Create a `tests` directory and add:

**`tests/analyzeString.test.js`**
```javascript
import analyzeString from '../utils/analyzeString.js';

describe('analyzeString', () => {
  test('should correctly analyze a palindrome', () => {
    const result = analyzeString('racecar');
    expect(result.is_palindrome).toBe(true);
    expect(result.length).toBe(7);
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
  });

  test('should generate character frequency map', () => {
    const result = analyzeString('hello');
    expect(result.character_frequency_map.l).toBe(2);
    expect(result.character_frequency_map.h).toBe(1);
  });
});
```

**`tests/naturalLanguageParser.test.js`**
```javascript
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

  test('should parse containing letter query', () => {
    const filters = parseNaturalLanguage('containing the letter a');
    expect(filters.contains_character).toBe('a');
  });

  test('should throw error for unparseable query', () => {
    expect(() => parseNaturalLanguage('gibberish')).toThrow();
  });
});
```

#### Integration Tests

**`tests/api.test.js`**
```javascript
import request from 'supertest';
import express from 'express';
import stringRoutes from '../routes/stringRoutes.js';

const app = express();
app.use(express.json());
app.use('/strings', stringRoutes);

describe('String API', () => {
  test('POST /strings should create a new string', async () => {
    const response = await request(app)
      .post('/strings')
      .send({ value: 'test' })
      .expect(201);
    
    expect(response.body.value).toBe('test');
    expect(response.body.properties.length).toBe(4);
  });

  test('POST /strings should return 409 for duplicate', async () => {
    await request(app).post('/strings').send({ value: 'duplicate' });
    await request(app).post('/strings').send({ value: 'duplicate' }).expect(409);
  });

  test('GET /strings should return all strings', async () => {
    const response = await request(app).get('/strings').expect(200);
    expect(response.body).toHaveProperty('data');
    expect(response.body).toHaveProperty('count');
  });

  test('GET /strings with filters should work', async () => {
    await request(app).post('/strings').send({ value: 'racecar' });
    const response = await request(app)
      .get('/strings?is_palindrome=true')
      .expect(200);
    
    expect(response.body.data.some(s => s.value === 'racecar')).toBe(true);
  });

  test('DELETE /strings/:value should delete string', async () => {
    await request(app).post('/strings').send({ value: 'deleteme' });
    await request(app).delete('/strings/deleteme').expect(204);
    await request(app).get('/strings/deleteme').expect(404);
  });
});
```

### Running Tests

```bash
# Install testing dependencies
npm install --save-dev jest supertest

# Add to package.json scripts:
# "test": "jest",
# "test:watch": "jest --watch",
# "test:coverage": "jest --coverage"

# Run tests
npm test
```

## Project Structure

```
stringanalyserstage1/
├── controllers/
│   └── stringController.js      # Request handlers for string operations
├── routes/
│   └── stringRoutes.js          # API route definitions
├── utils/
│   ├── analyzeString.js         # Core string analysis logic
│   └── naturalLanguageParser.js # Natural language query parser
├── tests/                       # Test files (to be created)
│   ├── analyzeString.test.js
│   ├── naturalLanguageParser.test.js
│   └── api.test.js
├── node_modules/                # Dependencies
├── package.json                 # Project configuration
├── package-lock.json           # Dependency lock file
├── server.js                   # Express server entry point
└── README.md                   # This file
```

## Technical Details

### String Analysis Properties

Each analyzed string contains:

| Property | Type | Description |
|----------|------|-------------|
| `length` | integer | Total character count including spaces |
| `is_palindrome` | boolean | Whether string reads same forwards/backwards (case-insensitive) |
| `unique_characters` | integer | Count of unique characters (excluding spaces) |
| `word_count` | integer | Number of words (space-separated) |
| `character_frequency_map` | object | Character occurrence count (excluding spaces) |
| `sha256_hash` | string | SHA-256 hash of the string value |

### Data Storage

- **Type**: In-memory array
- **Indexing**: SHA-256 hash-based
- **Persistence**: None (data lost on server restart)
- **Future**: Can be replaced with database (MongoDB, PostgreSQL, etc.)

### Dependencies

```json
{
  "express": "^5.1.0",     // Web framework
  "crypto": "^1.0.1",      // Hashing (built-in Node.js module)
  "nodemon": "^3.1.10"     // Development auto-reload
}
```

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Server port number |

Create a `.env` file for custom configuration:
```env
PORT=8080
```

### Error Handling

The API uses standard HTTP status codes:

| Code | Description |
|------|-------------|
| `200` | Success - GET requests |
| `201` | Created - POST requests |
| `204` | No Content - DELETE requests |
| `400` | Bad Request - Invalid parameters |
| `404` | Not Found - Resource not found |
| `409` | Conflict - Duplicate string |
| `422` | Unprocessable Entity - Invalid data type or conflicting filters |

### Security Considerations

**Current Implementation**:
- Input validation for type and format
- SHA-256 hashing for unique identification
- No SQL injection risk (in-memory storage)

**Recommendations for Production**:
- Add rate limiting
- Implement authentication/authorization
- Add CORS configuration
- Validate and sanitize all inputs
- Implement logging and monitoring
- Add HTTPS support
- Set up database persistence
- Add input size limits

### Performance Notes

- **In-Memory Storage**: Fast but limited by RAM
- **O(n) Filtering**: Scales linearly with data size
- **Hash Lookups**: O(1) for direct value queries
- **Recommended**: Add pagination for large datasets

## Future Enhancements

### Stage 2 Considerations

1. **Database Integration**: PostgreSQL/MongoDB for persistence
2. **Advanced Analytics**: Vowel/consonant ratio, readability scores
3. **Batch Operations**: Bulk create/update/delete
4. **Sorting**: Sort results by various properties
5. **Pagination**: Page through large result sets
6. **Caching**: Redis for frequently accessed strings
7. **Authentication**: User accounts and API keys
8. **WebSocket**: Real-time updates
9. **Export**: CSV/JSON export functionality
10. **Advanced NLP**: More sophisticated natural language parsing

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

ISC

## Support

For issues or questions, please open an issue in the repository or contact the maintainer.

---

**Version**: 1.0.0  
**Last Updated**: October 2025  
**API Status**: Stage 1 - Core Features Complete
