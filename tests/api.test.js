import request from 'supertest';
import express from 'express';
import stringRoutes from '../routes/stringRoutes.js';

const app = express();
app.use(express.json());
app.use('/strings', stringRoutes);

describe('String API Endpoints', () => {
  
  describe('POST /strings', () => {
    test('should create a new string', async () => {
      const response = await request(app)
        .post('/strings')
        .send({ value: 'test' })
        .expect(201);
      
      expect(response.body.value).toBe('test');
      expect(response.body.properties.length).toBe(4);
      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('created_at');
    });

    test('should return 409 for duplicate string', async () => {
      await request(app).post('/strings').send({ value: 'duplicate' });
      const response = await request(app)
        .post('/strings')
        .send({ value: 'duplicate' })
        .expect(409);
      
      expect(response.body.error).toBe('String already exists');
    });

    test('should return 400 for missing value', async () => {
      const response = await request(app)
        .post('/strings')
        .send({})
        .expect(400);
      
      expect(response.body.error).toBe("Missing 'value' field");
    });

    test('should return 422 for non-string value', async () => {
      const response = await request(app)
        .post('/strings')
        .send({ value: 123 })
        .expect(422);
      
      expect(response.body.error).toBe("'value' must be a string");
    });

    test('should correctly analyze palindrome', async () => {
      const response = await request(app)
        .post('/strings')
        .send({ value: 'racecar' })
        .expect(201);
      
      expect(response.body.properties.is_palindrome).toBe(true);
      expect(response.body.properties.word_count).toBe(1);
    });
  });

  describe('GET /strings', () => {
    beforeEach(async () => {
      // Setup test data
      await request(app).post('/strings').send({ value: 'racecar' });
      await request(app).post('/strings').send({ value: 'hello world' });
      await request(app).post('/strings').send({ value: 'noon' });
    });

    test('should return all strings', async () => {
      const response = await request(app).get('/strings').expect(200);
      
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('count');
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    test('should filter by is_palindrome', async () => {
      const response = await request(app)
        .get('/strings?is_palindrome=true')
        .expect(200);
      
      expect(response.body.data.every(s => s.properties.is_palindrome)).toBe(true);
    });

    test('should filter by min_length', async () => {
      const response = await request(app)
        .get('/strings?min_length=6')
        .expect(200);
      
      expect(response.body.data.every(s => s.properties.length >= 6)).toBe(true);
    });

    test('should filter by max_length', async () => {
      const response = await request(app)
        .get('/strings?max_length=5')
        .expect(200);
      
      expect(response.body.data.every(s => s.properties.length <= 5)).toBe(true);
    });

    test('should filter by word_count', async () => {
      const response = await request(app)
        .get('/strings?word_count=2')
        .expect(200);
      
      expect(response.body.data.every(s => s.properties.word_count === 2)).toBe(true);
    });

    test('should filter by contains_character', async () => {
      const response = await request(app)
        .get('/strings?contains_character=r')
        .expect(200);
      
      expect(response.body.data.every(s => s.value.toLowerCase().includes('r'))).toBe(true);
    });

    test('should apply multiple filters', async () => {
      const response = await request(app)
        .get('/strings?is_palindrome=true&word_count=1')
        .expect(200);
      
      expect(response.body.data.every(s => 
        s.properties.is_palindrome && s.properties.word_count === 1
      )).toBe(true);
    });

    test('should return 400 for invalid is_palindrome value', async () => {
      const response = await request(app)
        .get('/strings?is_palindrome=yes')
        .expect(400);
      
      expect(response.body.error).toContain('is_palindrome');
    });

    test('should return 400 for invalid min_length', async () => {
      await request(app).get('/strings?min_length=abc').expect(400);
      await request(app).get('/strings?min_length=-1').expect(400);
    });

    test('should return 400 if min_length > max_length', async () => {
      const response = await request(app)
        .get('/strings?min_length=10&max_length=5')
        .expect(400);
      
      expect(response.body.error).toContain('min_length');
    });
  });

  describe('GET /strings/:string_value', () => {
    test('should get string by value', async () => {
      await request(app).post('/strings').send({ value: 'findme' });
      
      const response = await request(app)
        .get('/strings/findme')
        .expect(200);
      
      expect(response.body.value).toBe('findme');
    });

    test('should return 404 for non-existent string', async () => {
      const response = await request(app)
        .get('/strings/doesnotexist')
        .expect(404);
      
      expect(response.body.error).toBe('String not found');
    });
  });

  describe('GET /strings/filter-by-natural-language', () => {
    beforeEach(async () => {
      await request(app).post('/strings').send({ value: 'racecar' });
      await request(app).post('/strings').send({ value: 'hello' });
      await request(app).post('/strings').send({ value: 'noon' });
    });

    test('should filter by natural language query', async () => {
      const response = await request(app)
        .get('/strings/filter-by-natural-language?query=palindromic')
        .expect(200);
      
      expect(response.body).toHaveProperty('interpreted_query');
      expect(response.body.interpreted_query.parsed_filters.is_palindrome).toBe(true);
    });

    test('should return 400 for missing query parameter', async () => {
      const response = await request(app)
        .get('/strings/filter-by-natural-language')
        .expect(400);
      
      expect(response.body.error).toBe("Missing 'query' parameter");
    });

    test('should return 400 for unparseable query', async () => {
      const response = await request(app)
        .get('/strings/filter-by-natural-language?query=gibberish')
        .expect(400);
      
      expect(response.body.error).toBe('Unable to parse natural language query');
    });

    test('should handle complex natural language query', async () => {
      const response = await request(app)
        .get('/strings/filter-by-natural-language?query=palindromic%20single%20word')
        .expect(200);
      
      const filters = response.body.interpreted_query.parsed_filters;
      expect(filters.is_palindrome).toBe(true);
      expect(filters.word_count).toBe(1);
    });
  });

  describe('DELETE /strings/:string_value', () => {
    test('should delete string by value', async () => {
      await request(app).post('/strings').send({ value: 'deleteme' });
      
      await request(app).delete('/strings/deleteme').expect(204);
      
      await request(app).get('/strings/deleteme').expect(404);
    });

    test('should return 404 for non-existent string', async () => {
      const response = await request(app)
        .delete('/strings/doesnotexist')
        .expect(404);
      
      expect(response.body.error).toBe('String not found');
    });
  });
});
