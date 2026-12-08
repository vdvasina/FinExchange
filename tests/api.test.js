const assert = require('assert');
const { getStateInstance } = require('../states/applicationStates');

describe('Контрольные тесты паттерна State (API)', () => {
  test('проверка базовых переходов статусов отклика', () => {
    assert.strictEqual(getStateInstance('new').canTransitionTo('viewed'), true);
    assert.strictEqual(getStateInstance('new').canTransitionTo('invited'), false);
    assert.strictEqual(getStateInstance('viewed').canTransitionTo('invited'), true);
    assert.strictEqual(getStateInstance('rejected').canTransitionTo('invited'), false);
  });
});
