const assert = require('assert');
const { getStateInstance } = require('../states/applicationStates');
console.log('Запуск контрольных тестов паттерна State...');
assert.strictEqual(getStateInstance('new').canTransitionTo('viewed'), true);
assert.strictEqual(getStateInstance('new').canTransitionTo('invited'), false);
assert.strictEqual(getStateInstance('viewed').canTransitionTo('invited'), true);
assert.strictEqual(getStateInstance('rejected').canTransitionTo('invited'), false);
console.log('Все тесты пройдены успешно (Нет регрессии)!');
