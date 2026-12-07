const request = require('supertest');
const app = require('./server');

describe('TaskFlow API Endpoints', () => {
  test('POST /api/tasks should create a new task and return 201', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Learn Jest' });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Learn Jest');
  });

  test('GET /api/tasks/1 should return 200', async () => {
    const res = await request(app).get('/api/tasks/1');

    expect(res.statusCode).toBe(200);
  });

  test('GET /api/tasks/99 should return 500 when task is not found', async () => {
    const res = await request(app).get('/api/tasks/99');

    expect(res.statusCode).toBe(500);
  });
});