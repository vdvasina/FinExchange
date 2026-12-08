class InvalidStatusTransitionError extends Error {
  constructor(currentStatus, targetStatus) {
    super(`Недопустимый переход статуса отклика: из "${currentStatus}" в "${targetStatus}"`);
    this.name = 'InvalidStatusTransitionError';
    this.statusCode = 400;
  }
}

class ApplicationState {
  constructor(name, allowedTransitions = []) {
    this.name = name;
    this.allowedTransitions = allowedTransitions;
  }

  canTransitionTo(targetStatus) {
    return this.allowedTransitions.includes(targetStatus);
  }

  transitionTo(targetStatus) {
    if (!this.canTransitionTo(targetStatus)) {
      throw new InvalidStatusTransitionError(this.name, targetStatus);
    }
    return getStateInstance(targetStatus);
  }
}

class NewState extends ApplicationState {
  constructor() {
    super('new', ['viewed', 'rejected']);
  }
}

class ViewedState extends ApplicationState {
  constructor() {
    super('viewed', ['invited', 'rejected']);
  }
}

class InvitedState extends ApplicationState {
  constructor() {
    super('invited', ['accepted', 'rejected']);
  }
}

class RejectedState extends ApplicationState {
  constructor() {
    super('rejected', []);
  }
}

class AcceptedState extends ApplicationState {
  constructor() {
    super('accepted', []);
  }
}

function getStateInstance(status) {
  switch (status) {
    case 'new': return new NewState();
    case 'viewed': return new ViewedState();
    case 'invited': return new InvitedState();
    case 'rejected': return new RejectedState();
    case 'accepted': return new AcceptedState();
    default: throw new Error(`Неизвестный статус: ${status}`);
  }
}

module.exports = { getStateInstance, InvalidStatusTransitionError };
