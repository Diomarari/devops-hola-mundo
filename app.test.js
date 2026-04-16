const request = require('supertest');
const app = require('./app');

describe('Pruebas Unitarias - Hola Mundo API', () => {

  test('GET / debería retornar status 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
  });

  test('GET / debería retornar HTML', async () => {
    const res = await request(app).get('/');
    expect(res.headers['content-type']).toMatch(/html/);
  });

  test('GET / debería contener Hola Mundo en el HTML', async () => {
    const res = await request(app).get('/');
    expect(res.text).toContain('Hola Mundo');
  });

  test('GET /health debería retornar OK', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });

  test('GET /ruta-inexistente debería retornar 404', async () => {
    const res = await request(app).get('/ruta-que-no-existe');
    expect(res.statusCode).toBe(404);
  });

});