// server/tests/auth.test.js
const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');

// We need a dummy describe block so Jest recognizes this as a test suite
describe('Auth Endpoints', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123'
      });
    
    // This expects a 201 Created status
    // It will FAIL now (returning 404) which is exactly what we want for TDD
    expect(res.statusCode).toEqual(201);
  });
});