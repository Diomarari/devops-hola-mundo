const request = require('supertest');
const app = require('./app');

describe('Pruebas Unitarias - Hola Mundo API', () => {

  test('GET / debería retornar status 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
  });

  test('GET / debería retornar el mensaje Hola Mundo', async () => {
    const res = await request(app).get('/');
    expect(res.body.message).toBe('¡Hola Mundo! 🌍');
  });

  test('GET / debería retornar status running', async () => {
    const res = await request(app).get('/');
    expect(res.body.status).toBe('running');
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
