import express from 'express';
import {
    addLayer,
    deleteLayer,
    editLayer,
    getLayer,
    getLayers,
} from '../controllers/layer';
import { sendErrorResponse } from '../helpers/send-error-response';
import { auth } from '../middlewares/auth';
import { hasRole } from '../middlewares/has-role';
import { Role } from '../constants/roles';

export const router = express.Router({ mergeParams: true });

router.get('/', async (req, res) => {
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

router.get('/:id', async (req, res) => {
    try {
        const layer = await getLayer(req.params.id);
        res.send({ error: null, layer: layer });
    } catch (error) {
        sendErrorResponse(res, error, 'Неизвестная ошибка получения слоя');
    }
});

router.post('/api/layers', auth, hasRole([Role.ADMIN]), async (req, res) => {
    try {
        const newLayer = await addLayer(req.body);
        res.send({ error: null, newLayer: newLayer });
    } catch (error) {
        sendErrorResponse(res, error, 'Неизвестная ошибка добавления слоя');
    }
});

router.patch('/api/layers/:id', auth, hasRole([Role.ADMIN]), async (req, res) => {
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

router.delete('/api/layers/:id', auth, hasRole([Role.ADMIN]), async (req, res) => {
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
