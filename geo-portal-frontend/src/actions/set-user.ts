import { ACTION_TYPE } from './action-type';
import type { IUser } from '../constants/constants';

export const setUser = (user: IUser) => ({
    type: ACTION_TYPE.SET_USER,
    payload: user,
});
