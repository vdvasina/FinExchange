class ApplicationState { canTransitionTo() { return false; } }
class NewState extends ApplicationState { canTransitionTo(s) { return ['viewed', 'rejected'].includes(s); } }
class ViewedState extends ApplicationState { canTransitionTo(s) { return ['invited', 'rejected'].includes(s); } }
class InvitedState extends ApplicationState {}
class RejectedState extends ApplicationState {}

const stateMap = { new: new NewState(), viewed: new ViewedState(), invited: new InvitedState(), rejected: new RejectedState() };
function getStateInstance(status) { return stateMap[status] || new ApplicationState(); }

module.exports = { getStateInstance, NewState, ViewedState, InvitedState, RejectedState };
