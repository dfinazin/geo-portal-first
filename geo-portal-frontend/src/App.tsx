import { PROJECT_COLORS } from './constants/constants';
import { IconMui } from './components/styled-icons';
import './fonts/font-mui.css';

const testUserRegister = () => {
    fetch('/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            login: 'user2',
            password: 'qQ!11111',
        }),
    })
        .then((res) => res.json())
        .then((res) => console.log(res));
};

const testUserLogin = () => {
    fetch('/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            login: 'admin',
            password: 'qQ!11111',
        }),
    })
        .then((res) => res.json())
        .then((res) => console.log(res));
};

const testUserLogout = () => {
    fetch('api/logout', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    console.log('logout');
};

const testGetUsers = () => {
    fetch('/api/users', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    })
        .then((res) => res.json())
        .then((res) => console.log(res));
};

const testUserUpdate = () => {
    fetch('/api/users/69aa9477f76ed71915eae592', {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            roleId: 1,
        }),
    });
};

const testUserDelete = () => {
    fetch('/api/users/69aee894d6a0b08bcb13c42f', {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
    });
};

export const App = () => {
    return (
        <>
            <button onClick={testUserRegister}>
                <IconMui color={PROJECT_COLORS.blue}>layers</IconMui>
            </button>
            <button onClick={testUserLogin}>
                <IconMui color={PROJECT_COLORS.blue}>login</IconMui>
            </button>
            <button onClick={testUserLogout}>
                <IconMui color={PROJECT_COLORS.blue}>logout</IconMui>
            </button>
            <button onClick={testGetUsers}>
                <IconMui color={PROJECT_COLORS.blue}>supervisor_account</IconMui>
            </button>
            <button onClick={testUserUpdate}>
                <IconMui color={PROJECT_COLORS.blue}>manage_accounts</IconMui>
            </button>
            <button onClick={testUserDelete}>
                <IconMui color={PROJECT_COLORS.blue}>voice_over_off</IconMui>
            </button>
        </>
    );
};
