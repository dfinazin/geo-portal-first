import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { addUser, getUsers } from './controllers/user';
import { addLayer, getLayers } from './controllers/layer';
import { mapUser } from './helpers/map-user';

dotenv.config({ path: './src/.env' });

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

app.get('/api/layers', async (req, res) => {
    const layers = await getLayers();
    res.send({ layers });
});
app.post('/api/layers', async (req, res) => {
    const newLayer = await addLayer(req.body);
});

const backDBUrl = process.env.GEO_PORTAL_DB_LOCAL;
const backPort = process.env.BACKEND_PORT || '3000';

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
