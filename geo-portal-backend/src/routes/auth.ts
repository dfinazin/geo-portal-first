import express from 'express';
import { addUser, login } from '../controllers/user';
import { mapUser } from '../helpers/map-user';
import { sendErrorResponse } from '../helpers/send-error-response';

export const router = express.Router({ mergeParams: true });

router.post('/register', async (req, res) => {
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

router.post('/login', async (req, res) => {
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

router.post('/logout', (req, res) => {
    res.cookie('token', '', { httpOnly: true }).send({});
});
