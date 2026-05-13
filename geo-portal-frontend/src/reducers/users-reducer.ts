const initialUsersState = {};
export const usersReducer = (
    state = initialUsersState,
    action: { type: string; payload?: string },
) => {
    switch (action.type) {
        default:
            return state;
            break;
    }
};
