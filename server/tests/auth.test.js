// server/tests/auth.test.js
const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
const User = require('../models/User'); // Import User to clean up database

describe('Auth Endpoints', () => {

  // Cleanup before tests to ensure unique emails
  beforeEach(async () => {
    await User.deleteMany({});
  });

  // TEST 1: Register
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123'
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('token');
  }); // <--- IMPORTANT: This test MUST close here with });

  // TEST 2: Login (The new test)
  it('should login an existing user', async () => {
    // 1. Create a user first (so we have someone to log in)
    await request(app)
      .post('/api/auth/register')
      .send({
        username: 'loginuser',
        email: 'login@example.com',
        password: 'password123'
      });

    // 2. Attempt to log in
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'login@example.com',
        password: 'password123'
      });

    // 3. Expect success (200 OK) and a Token
    // This will FAIL now (404) because /login doesn't exist yet
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });

});