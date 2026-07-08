import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import { thunk } from 'redux-thunk';
import { userReducer, usersReducer, layersReduser } from './reducers';
import type { ILayer, IUser } from './constants/constants';

interface RootState {
    user: IUser;
    users: ReturnType<typeof usersReducer>;
    layers: ILayer[];
}

const reducer = combineReducers({
    user: userReducer,
    users: usersReducer,
    layers: layersReduser,
});

interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose;
}

const composeEnhancers =
    (window as Window).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(reducer, composeEnhancers(applyMiddleware(thunk)));

export type { RootState };
