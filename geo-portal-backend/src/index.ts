import express from 'express';
import mongoose from 'mongoose';
import { config } from './config';
import {
    addUser,
    deleteUser,
    getRoles,
    getUsers,
    login,
    updateUser,
} from './controllers/user';
import { addLayer, getLayers } from './controllers/layer';
import { mapUser } from './helpers/map-user';
import { auth } from './middlewares/auth';
import { hasRole } from './middlewares/has-role';
import { Role } from './constants/roles';
import cookieParser from 'cookie-parser';

const app = express();
app.use(express.json());
app.use(cookieParser());

app.post('/api/register', async (req, res) => {
    try {
        const { user, token } = await addUser(req.body.login, req.body.password);
        res.cookie('token', token, { httpOnly: true }).send({
            error: null,
            user: mapUser(user),
        });
    } catch (error) {
        if (error instanceof Error) {
            res.send({
                error: error.message || 'Неизвестная ошибка при регистрации',
            });
        } else {
            res.send({ error: 'Неизвестная ошибка при регистрации' });
        }
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { user, token } = await login(req.body.login, req.body.password);
        res.cookie('token', token, { httpOnly: true }).send({
            error: null,
            user: mapUser(user),
        });
    } catch (error) {
        if (error instanceof Error) {
            res.send({
                error: error.message || 'Неизвестная ошибка при регистрации',
            });
        } else {
            res.send({ error: 'Неизвестная ошибка при регистрации' });
        }
    }
});

app.use(auth);

app.post('/api/logout', (req, res) => {
    res.cookie('token', '', { httpOnly: true }).send({});
});

app.get('/api/users', hasRole([Role.ADMIN]), async (req, res) => {
    try {
        const users = await getUsers();
        res.send({ error: null, users: users.map(mapUser) });
    } catch (error) {
        if (error instanceof Error) {
            res.send({
                error:
                    error.message ||
                    'Неизвестная ошибка получения списка пользователей',
            });
        } else {
            res.send({ error: 'Неизвестная ошибка получения списка пользователей' });
        }
    }
});

app.get('/api/roles', hasRole([Role.ADMIN]), (req, res) => {
    const roles = getRoles();
    res.send({ error: null, roles: roles });
});

app.patch('/api/users/:id', hasRole([Role.ADMIN]), async (req, res) => {
    try {
        if (typeof req.params.id !== 'string') {
            return res.send({ error: 'Неверный формат ID пользователя' });
        }
        const newUser = await updateUser(req.params.id, { role_id: req.body.roleId });
        if (!newUser) {
            return res.send({ error: 'Ошибка обновления данных пользователя' });
        }
        res.send({ error: null, user: mapUser(newUser) });
    } catch (error) {
        if (error instanceof Error) {
            res.send({
                error:
                    error.message ||
                    'Неизвестная ошибка обновления данных пользователя',
            });
        } else {
            res.send({ error: 'Неизвестная ошибка обновления данных пользователя' });
        }
    }
});

app.delete('/api/users/:id', hasRole([Role.ADMIN]), async (req, res) => {
    try {
        if (typeof req.params.id !== 'string') {
            return res.send({ error: 'Неверный формат ID пользователя' });
        }
        await deleteUser(req.params.id);
        res.send({ error: null });
    } catch (error) {
        if (error instanceof Error) {
            res.send({
                error:
                    error.message || 'Неизвестная ошибка при удалении пользователя',
            });
        } else {
            res.send({ error: 'Неизвестная ошибка при удалении пользователя' });
        }
    }
});

app.get('/api/layers', async (req, res) => {
    const layers = await getLayers();
    res.send({ layers });
});
app.post('/api/layers', async (req, res) => {
    const newLayer = await addLayer(req.body);
});

const backDBUrl = config.db.host;
const backPort = config.backend.port;

if (!backDBUrl) {
    throw new Error('База данных не задана');
} else {
    mongoose
        .connect(backDBUrl)
        .then(() => {
            app.listen(backPort, () => {
                console.log(`Server is started on PORT ${backPort}...`);
            });
        })
        .catch((error) => {
            console.log('Failed to connect to MongoDB:', error.message);
            console.log('Starting server without database connection...');
            app.listen(backPort, () => {
                console.log(
                    `Server has been started on port ${backPort} (without DB)...`,
                );
            });
        });
}
