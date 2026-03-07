import { PROJECT_COLORS } from './constants/constants';
import { IconMui } from './components/styled-icons';
import './fonts/font-mui.css';

const testUserRegister = () => {
    console.log('test');
    fetch('/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            login: 'test3',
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
            login: 'test3',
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
        </>
    );
};
