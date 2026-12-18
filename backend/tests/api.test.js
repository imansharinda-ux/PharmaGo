const request = require('supertest');
const app = require('../server');

describe('PharmaGo API', () => {
  test('GET / returns the welcome message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('Running');
  });

  test('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('unknown route returns 404', async () => {
    const res = await request(app).get('/api/not-a-route');
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Route not found');
  });

  test('login with an invalid email returns 400', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'not-an-email', password: 'x' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Invalid email');
  });

  test('register with a short password returns 400', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'a@b.com', password: '123', name: 'Test' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Password must be at least 6 characters');
  });
});
