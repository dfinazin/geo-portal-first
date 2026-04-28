import { PROJECT_COLORS } from '../constants/constants';
import { IconMui } from './styled-icons';

export const BackendConnectedTest = () => {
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

    const testGetLayers = () => {
        fetch('/api/layers?search=&limit=0&page=1', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
            .then((res) => res.json())
            .then((res) => console.log(res));
    };

    const testGetLayer = () => {
        fetch('api/layers/6994bf4c96b95e825825f956', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
            .then((res) => res.json())
            .then((res) => console.log(res));
    };

    const testAddLayer = () => {
        fetch('/api/layers', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                type: 'OSM',
                title: 'Test3_OSM',
                color: '#123',
                description: 'No',
                url: '',
            }),
        })
            .then((res) => res.json())
            .then((res) => console.log(res));
    };

    const testEditLayer = () => {
        fetch('/api/layers/69b1c742b7b20f552f13809f', {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                description: 'Yes',
            }),
        })
            .then((res) => res.json())
            .then((res) => console.log(res));
    };

    const testDeleteLayer = () => {
        fetch('/api/layers/69b1c742b7b20f552f13809f', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        })
            .then((res) => res.json())
            .then((res) => console.log(res));
    };
    return (
        <div>
            <button onClick={testUserRegister}>
                <IconMui color={PROJECT_COLORS.blue}>assignment_ind</IconMui>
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
            <button onClick={testGetLayers}>
                <IconMui color={PROJECT_COLORS.blue}>layers</IconMui>
            </button>
            <button onClick={testGetLayer}>
                <IconMui color={PROJECT_COLORS.blue}>library_add_check</IconMui>
            </button>
            <button onClick={testAddLayer}>
                <IconMui color={PROJECT_COLORS.blue}>library_add</IconMui>
            </button>
            <button onClick={testEditLayer}>
                <IconMui color={PROJECT_COLORS.blue}>difference</IconMui>
            </button>
            <button onClick={testDeleteLayer}>
                <IconMui color={PROJECT_COLORS.blue}>layers_clear</IconMui>
            </button>
        </div>
    );
};
