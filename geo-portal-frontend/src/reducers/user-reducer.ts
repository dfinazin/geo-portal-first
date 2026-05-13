import { ACTION_TYPE } from '../actions';
import { ROLE } from '../constants/constants';
import type { IUser } from '../constants/constants';

const getInitialState = (): IUser => {
    try {
        const currentUserDataJSON = sessionStorage.getItem('userData');
        if (currentUserDataJSON) {
            const userData = JSON.parse(currentUserDataJSON);
            return {
                ...userData,
                roleId: Number(userData.roleId),
            };
        }
    } catch (error) {
        console.error('Ошибка чтения userData из sessionStorage:', error);
    }

    return {
        id: null,
        login: null,
        roleId: ROLE.GUEST,
        createdAt: null,
    };
};

export const userReducer = (
    state = getInitialState(),
    action: { type: string; payload?: IUser },
) => {
    switch (action.type) {
        case ACTION_TYPE.SET_USER:
            return {
                ...state,
                ...action.payload,
            };
        case ACTION_TYPE.LOGOUT_USER: {
            return getInitialState();
        }
        default:
            return state;
    }
};
