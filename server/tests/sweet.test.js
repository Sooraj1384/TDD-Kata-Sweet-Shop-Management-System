// server/tests/sweet.test.js
const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
const User = require('../models/User');
const Sweet = require('../models/Sweet');

describe('Sweets API', () => {
  let token;

  // Cleanup & Setup before tests
  beforeEach(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});

    // 1. Register & Login a dummy user to get a token
    await request(app).post('/api/auth/register').send({
      username: 'owner',
      email: 'owner@example.com',
      password: 'password123'
    });

    const res = await request(app).post('/api/auth/login').send({
      email: 'owner@example.com',
      password: 'password123'
    });

    token = res.body.token;
  });

  // Test 1: Protect the route
  it('should deny access without a token', async () => {
    const res = await request(app)
      .post('/api/sweets')
      .send({
        name: 'Chocolate Lava',
        price: 5.99,
        category: 'Cake',
        quantity: 10
      });
    
    expect(res.statusCode).toEqual(401);
  });

  // Test 2: Add Sweet (Happy Path)
  it('should add a new sweet if authorized', async () => {
    const res = await request(app)
      .post('/api/sweets')
      .set('x-auth-token', token)
      .send({
        name: 'Chocolate Lava',
        price: 5.99,
        category: 'Cake',
        quantity: 10
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('name', 'Chocolate Lava');
  });

  // NEW: Inventory Operations Block (Now correctly outside the previous 'it')
  describe('Inventory Operations', () => {
    let sweetId;

    // Create a sweet before testing purchase
    beforeEach(async () => {
      const sweet = new Sweet({
        name: 'Inventory Test Sweet',
        price: 2.50,
        category: 'Test',
        quantity: 1 // Start with only 1 in stock
      });
      const savedSweet = await sweet.save();
      sweetId = savedSweet._id;
    });

    it('should decrease quantity upon purchase', async () => {
      const res = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('x-auth-token', token);

      expect(res.statusCode).toEqual(200);
      expect(res.body.quantity).toEqual(0); // 1 - 1 = 0
    });

    it('should return error if out of stock', async () => {
      // First purchase to drain stock
      await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('x-auth-token', token);

      // Second purchase should fail
      const res = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('x-auth-token', token);
      
      expect(res.statusCode).toEqual(400);
      expect(res.body.msg).toEqual('Out of stock');
    });
  });

  describe('Retrieval Operations', () => {
    beforeEach(async () => {
      // Seed database with two sweets
      await Sweet.create([
        { name: 'Apple Pie', price: 10, category: 'Pie', quantity: 5 },
        { name: 'Chocolate Cake', price: 15, category: 'Cake', quantity: 3 }
      ]);
    });

    it('should retrieve all sweets', async () => {
      const res = await request(app).get('/api/sweets');
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.length).toEqual(2);
    });

    it('should search sweets by name', async () => {
      // Search for 'Apple'
      const res = await request(app).get('/api/sweets/search?q=Apple');
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.length).toEqual(1);
      expect(res.body[0].name).toEqual('Apple Pie');
    });
  });
});