# String Analyzer API - Example Requests

Quick reference guide with copy-paste ready cURL commands for testing the API.

## Prerequisites

- Server running on `http://localhost:3000`
- Start server with: `npm start` or `npm run dev`

## Basic Operations

### 1. Health Check

```bash
curl http://localhost:3000/
```

**Expected Response:**
```json
{
  "message": "String Analyzer API - Stage 1"
}
```

---

## String Creation

### Create a Palindrome

```bash
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{"value": "racecar"}'
```

### Create a Multi-word String

```bash
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{"value": "hello world"}'
```

### Create Multiple Test Strings

```bash
# Single words
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "noon"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "level"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "programming"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "api"}'

# Multi-word phrases
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "the quick brown fox"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "test string"}'
```

### Test Error Cases

```bash
# Missing value field (400 error)
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{}'

# Non-string value (422 error)
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{"value": 123}'

# Duplicate string (409 error)
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "duplicate"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "duplicate"}'
```

---

## Retrieving Strings

### Get All Strings

```bash
curl http://localhost:3000/strings
```

### Get Specific String by Value

```bash
curl http://localhost:3000/strings/racecar
```

```bash
# Test 404 error
curl http://localhost:3000/strings/nonexistent
```

---

## Filtering Strings

### Filter by Palindrome Status

```bash
# Get all palindromes
curl "http://localhost:3000/strings?is_palindrome=true"

# Get non-palindromes
curl "http://localhost:3000/strings?is_palindrome=false"
```

### Filter by Length

```bash
# Minimum length of 5 characters
curl "http://localhost:3000/strings?min_length=5"

# Maximum length of 10 characters
curl "http://localhost:3000/strings?max_length=10"

# Length between 5 and 10 characters
curl "http://localhost:3000/strings?min_length=5&max_length=10"
```

### Filter by Word Count

```bash
# Single word strings
curl "http://localhost:3000/strings?word_count=1"

# Two word strings
curl "http://localhost:3000/strings?word_count=2"

# Four word phrases
curl "http://localhost:3000/strings?word_count=4"
```

### Filter by Character Presence

```bash
# Strings containing 'a'
curl "http://localhost:3000/strings?contains_character=a"

# Strings containing 'e'
curl "http://localhost:3000/strings?contains_character=e"
```

### Combined Filters

```bash
# Palindromic single words
curl "http://localhost:3000/strings?is_palindrome=true&word_count=1"

# Single words longer than 5 characters containing 'e'
curl "http://localhost:3000/strings?word_count=1&min_length=6&contains_character=e"

# Palindromes between 4-7 characters
curl "http://localhost:3000/strings?is_palindrome=true&min_length=4&max_length=7"
```

### Test Invalid Filters

```bash
# Invalid is_palindrome value (400 error)
curl "http://localhost:3000/strings?is_palindrome=yes"

# Invalid min_length (400 error)
curl "http://localhost:3000/strings?min_length=abc"

# min_length > max_length (400 error)
curl "http://localhost:3000/strings?min_length=10&max_length=5"

# Invalid contains_character (400 error)
curl "http://localhost:3000/strings?contains_character=ab"
```

---

## Natural Language Queries

### Palindromic Strings

```bash
curl "http://localhost:3000/strings/filter-by-natural-language?query=palindromic"
```

### Single Word Strings

```bash
curl "http://localhost:3000/strings/filter-by-natural-language?query=single%20word"
```

### Strings Longer Than X

```bash
# Longer than 5 characters (min_length = 6)
curl "http://localhost:3000/strings/filter-by-natural-language?query=longer%20than%205"

# Longer than 10 characters
curl "http://localhost:3000/strings/filter-by-natural-language?query=longer%20than%2010"
```

### Strings Containing Specific Letter

```bash
# Containing 'a'
curl "http://localhost:3000/strings/filter-by-natural-language?query=containing%20the%20letter%20a"

# Containing 'e'
curl "http://localhost:3000/strings/filter-by-natural-language?query=containing%20the%20letter%20e"
```

### Strings with First Vowel

```bash
curl "http://localhost:3000/strings/filter-by-natural-language?query=containing%20the%20first%20vowel"
```

### Complex Natural Language Queries

```bash
# Palindromic single words
curl "http://localhost:3000/strings/filter-by-natural-language?query=palindromic%20single%20word"

# Palindromic single words longer than 5 characters
curl "http://localhost:3000/strings/filter-by-natural-language?query=palindromic%20single%20word%20longer%20than%205"

# Single word containing 'e' and longer than 7 characters
curl "http://localhost:3000/strings/filter-by-natural-language?query=single%20word%20containing%20the%20letter%20e%20longer%20than%207"
```

### Test Invalid Natural Language Queries

```bash
# Unparseable query (400 error)
curl "http://localhost:3000/strings/filter-by-natural-language?query=gibberish"

# Missing query parameter (400 error)
curl "http://localhost:3000/strings/filter-by-natural-language"
```

---

## Deletion

### Delete String by Value

```bash
# Create a string
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{"value": "deleteme"}'

# Delete it
curl -X DELETE http://localhost:3000/strings/deleteme

# Try to get it (should return 404)
curl http://localhost:3000/strings/deleteme
```

### Test Delete Errors

```bash
# Delete non-existent string (404 error)
curl -X DELETE http://localhost:3000/strings/nonexistent
```

---

## Complete Workflow Example

```bash
# 1. Check API is running
curl http://localhost:3000/

# 2. Create test data
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "racecar"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "hello world"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "noon"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "programming"}'
curl -X POST http://localhost:3000/strings -H "Content-Type: application/json" -d '{"value": "level"}'

# 3. View all strings
curl http://localhost:3000/strings

# 4. Find palindromes
curl "http://localhost:3000/strings?is_palindrome=true"

# 5. Find single words
curl "http://localhost:3000/strings?word_count=1"

# 6. Natural language query
curl "http://localhost:3000/strings/filter-by-natural-language?query=palindromic%20single%20word"

# 7. Get specific string
curl http://localhost:3000/strings/racecar

# 8. Delete a string
curl -X DELETE http://localhost:3000/strings/programming

# 9. Verify deletion
curl http://localhost:3000/strings
```

---

## PowerShell Examples (Windows)

If using PowerShell on Windows, use `Invoke-RestMethod` or `Invoke-WebRequest`:

### Create String (PowerShell)

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/strings" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"value": "racecar"}'
```

### Get All Strings (PowerShell)

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/strings" -Method Get
```

### Filter Palindromes (PowerShell)

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/strings?is_palindrome=true" -Method Get
```

### Delete String (PowerShell)

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/strings/racecar" -Method Delete
```

---

## HTTPie Examples

HTTPie is a user-friendly alternative to cURL:

```bash
# Install HTTPie: pip install httpie

# Create string
http POST localhost:3000/strings value="racecar"

# Get all strings
http GET localhost:3000/strings

# Filter
http GET localhost:3000/strings is_palindrome==true

# Natural language
http GET localhost:3000/strings/filter-by-natural-language query=="palindromic single word"

# Delete
http DELETE localhost:3000/strings/racecar
```

---

## Tips

1. **URL Encoding**: Remember to URL-encode query parameters with spaces
   - Space = `%20`
   - Example: `single word` → `single%20word`

2. **Pretty Print JSON**: Add ` | jq` to cURL commands for formatted output
   ```bash
   curl http://localhost:3000/strings | jq
   ```

3. **Save Response**: Redirect to file
   ```bash
   curl http://localhost:3000/strings > output.json
   ```

4. **Include Headers**: Add `-i` flag to see response headers
   ```bash
   curl -i http://localhost:3000/strings
   ```

5. **Verbose Output**: Add `-v` flag for detailed request/response info
   ```bash
   curl -v http://localhost:3000/strings
   ```
