const { getStateInstance, InvalidStatusTransitionError } = require('../states/applicationStates');

describe('ApplicationState (State Pattern)', () => {
  test('разрешает допустимый переход new -> viewed', () => {
    const state = getStateInstance('new');
    const nextState = state.transitionTo('viewed');
    expect(nextState.name).toBe('viewed');
  });

  test('блокирует недопустимый переход rejected -> invited', () => {
    const state = getStateInstance('rejected');
    expect(() => state.transitionTo('invited')).toThrow(InvalidStatusTransitionError);
  });
});
