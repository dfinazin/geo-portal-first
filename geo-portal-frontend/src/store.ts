import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import { thunk } from 'redux-thunk';
import { userReducer, usersReducer } from './reducers';
import type { IUser } from './constants/constants';

interface RootState {
    user: IUser;
    users: ReturnType<typeof usersReducer>;
}

const reducer = combineReducers({
    user: userReducer,
    users: usersReducer,
});

interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose;
}

const composeEnhancers =
    (window as Window).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(reducer, composeEnhancers(applyMiddleware(thunk)));

export type { RootState };
