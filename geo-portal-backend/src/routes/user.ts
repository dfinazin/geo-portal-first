import express from 'express';
import { Role } from '../constants/roles';
import { getUsers, getRoles, editUser, deleteUser } from '../controllers/user';
import { mapUser } from '../helpers/map-user';
import { sendErrorResponse } from '../helpers/send-error-response';
import { hasRole } from '../middlewares/has-role';
import { auth } from '../middlewares/auth';

export const router = express.Router({ mergeParams: true });

router.get('/', auth, hasRole([Role.ADMIN]), async (req, res) => {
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

router.get('/roles', auth, hasRole([Role.ADMIN]), (req, res) => {
    const roles = getRoles();
    res.send({ error: null, roles: roles });
});

router.patch('/:id', auth, hasRole([Role.ADMIN]), async (req, res) => {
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

router.delete('/:id', auth, hasRole([Role.ADMIN]), async (req, res) => {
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
