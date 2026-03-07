import express from 'express';
import mongoose from 'mongoose';
import { config } from './config';
import { addUser, getUsers, login } from './controllers/user';
import { addLayer, getLayers } from './controllers/layer';
import { mapUser } from './helpers/map-user';

const app = express();
app.use(express.json());

app.post('/api/register', async (req, res) => {
    try {
        const user = await addUser(req.body.login, req.body.password);
        res.send({ error: null, user: mapUser(user) });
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

app.post('/api/logout', (req, res) => {
    res.cookie('token', '', { httpOnly: true }).send({});
    console.log('logout');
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
