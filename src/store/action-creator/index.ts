import * as UserActionCreators from './user';
import * as TodoActionCreators from './todo';
import * as TaskActionCreators from './task';

// eslint-disable-next-line
export default {
  ...UserActionCreators,
  ...TodoActionCreators,
  ...TaskActionCreators,
};
