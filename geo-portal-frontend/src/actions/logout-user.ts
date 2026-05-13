import { request } from '../utiles';
import { ACTION_TYPE } from './action-type';
export const logoutUser = () => {
    request('/api/logout', 'POST');
    return {
        type: ACTION_TYPE.LOGOUT_USER,
    };
};
