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

export const App = () => {
    return (
        <>
            <button onClick={testUserRegister}>
                <IconMui color={PROJECT_COLORS.blue}>layers</IconMui>
            </button>
        </>
    );
};
