import express from 'express';
import mongoose from 'mongoose';
import { config } from './config';
import {
    addUser,
    deleteUser,
    getRoles,
    getUsers,
    login,
    editUser,
} from './controllers/user';
import {
    addLayer,
    deleteLayer,
    editLayer,
    getLayer,
    getLayers,
} from './controllers/layer';
import { mapUser } from './helpers/map-user';
import { auth } from './middlewares/auth';
import { hasRole } from './middlewares/has-role';
import { Role } from './constants/roles';
import cookieParser from 'cookie-parser';
import { sendErrorResponse } from './helpers/send-error-response';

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
        sendErrorResponse(res, error, 'Неизвестная ошибка при регистрации');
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
        sendErrorResponse(res, error, 'Неизвестная ошибка входа (login)');
    }
});

app.get('/api/layers', async (req, res) => {
    try {
        console.log(
            'search: ',
            req.query.search,
            'limit: ',
            req.query.limit,
            'page: ',
            req.query.page,
        );
        if (typeof req.query.search !== 'string') {
            req.query.search = '';
        }
        const layersData = await getLayers(
            req.query.search,
            Number(req.query.limit),
            Number(req.query.page),
        );
        res.send({ error: null, layersData });
    } catch (error) {
        sendErrorResponse(res, error, 'Неизвестная ошибка получения списка слоев');
    }
});

app.get('/api/layers/:id', async (req, res) => {
    try {
        const layer = await getLayer(req.params.id);
        res.send({ error: null, layer: layer });
    } catch (error) {
        sendErrorResponse(res, error, 'Неизвестная ошибка получения слоя');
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
        sendErrorResponse(
            res,
            error,
            'Неизвестная ошибка получения списка пользователей',
        );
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
        const newUser = await editUser(req.params.id, { role_id: req.body.roleId });
        if (!newUser) {
            return res.send({ error: 'Ошибка обновления данных пользователя' });
        }
        res.send({ error: null, user: mapUser(newUser) });
    } catch (error) {
        sendErrorResponse(
            res,
            error,
            'Неизвестная ошибка обновления данных пользователя',
        );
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
        sendErrorResponse(res, error, 'Неизвестная ошибка при удалении пользователя');
    }
});

app.post('/api/layers', hasRole([Role.ADMIN]), async (req, res) => {
    try {
        const newLayer = await addLayer(req.body);
        res.send({ error: null, newLayer: newLayer });
    } catch (error) {
        sendErrorResponse(res, error, 'Неизвестная ошибка добавления слоя');
    }
});

app.patch('/api/layers/:id', hasRole([Role.ADMIN]), async (req, res) => {
    try {
        if (typeof req.params.id !== 'string') {
            return res.send({ error: 'Неверный формат ID пользователя' });
        }
        const editedLayer = await editLayer(req.params.id, req.body);
        res.send({ error: null, editedLayer: editedLayer });
    } catch (error) {
        sendErrorResponse(res, error, 'Неизвестная ошибка добавления слоя');
    }
});

app.delete('/api/layers/:id', hasRole([Role.ADMIN]), async (req, res) => {
    try {
        if (typeof req.params.id !== 'string') {
            return res.send({ error: 'Неверный формат ID пользователя' });
        }
        await deleteLayer(req.params.id);
        res.send({ error: null });
    } catch (error) {
        sendErrorResponse(res, error, 'Неизвестная ошибка добавления слоя');
    }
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
