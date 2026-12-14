const assert = require('assert');
const http = require('http');
const app = require('../server');
const { getStateInstance } = require('../states/applicationStates');
const { changeApplicationStatus } = require('../services/applicationService');
jest.mock('bcrypt', () => ({
  hash: jest.fn((pw, rounds, cb) => (cb ? cb(null, 'hashed') : Promise.resolve('hashed'))),
  hashSync: jest.fn(() => 'hashed'),
  compare: jest.fn((pw, hash, cb) => (cb ? cb(null, false) : Promise.resolve(false))),
  compareSync: jest.fn(() => false)
}));

function sendRequest(server, method, path, body = null) {
  return new Promise((resolve, reject) => {
    const port = server.address().port;
    const payload = body ? JSON.stringify(body) : null;
    const options = {
      hostname: '127.0.0.1',
      port,
      path,
      method,
      headers: { 'Content-Type': 'application/json' }
    };
    if (payload) options.headers['Content-Length'] = Buffer.byteLength(payload);

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        let parsed = data;
        try { parsed = JSON.parse(data); } catch (e) {}
        resolve({ status: res.statusCode, body: parsed });
      });
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

describe('Контрольные и интеграционные тесты API и сервисов', () => {
  let server;

  beforeAll((done) => {
    server = app.listen(0, done);
  });

  afterAll((done) => {
    server.close(done);
  });

  test('проверка базовых переходов статусов отклика (Unit State)', () => {
    assert.strictEqual(getStateInstance('new').canTransitionTo('viewed'), true);
    assert.strictEqual(getStateInstance('new').canTransitionTo('invited'), false);
    assert.strictEqual(getStateInstance('viewed').canTransitionTo('invited'), true);
    assert.strictEqual(getStateInstance('rejected').canTransitionTo('invited'), false);
  });

  // Интеграционный тест 1 (Позитивный): REST API + Роутер + БД (получение ленты вакансий)
  test('Интеграционный тест 1 (Позитивный): GET /api/vacancies возвращает список вакансий из БД', async () => {
    const res = await sendRequest(server, 'GET', '/api/vacancies');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(Array.isArray(res.body), true);
  });

  // Интеграционный тест 2 (Негативный): REST API + AuthController + БД (вход с неверными данными)
  test('Интеграционный тест 2 (Негативный): POST /api/auth/login отклоняет несуществующего пользователя', async () => {
    const res = await sendRequest(server, 'POST', '/api/auth/login', {
      email: 'nonexistent_user_test@example.com',
      password: 'wrongpassword123'
    });
    assert.ok([400, 401, 404].includes(res.status));
  });

  // Интеграционный тест 3 (Граничный): ApplicationService + SQLite + State Machine + Observer
  test('Интеграционный тест 3 (Граничный): changeApplicationStatus корректно обрабатывает несуществующий ID отклика', (done) => {
    changeApplicationStatus(-1, 'viewed', (err, result) => {
      assert.strictEqual(result, undefined);
      assert.strictEqual(err.code, 404);
      assert.strictEqual(err.message, 'Отклик не найден');
      done();
    });
  });
});
