import express from 'express';
import { router as auth } from './auth';
import { router as layer } from './layer';
import { router as user } from './user';

export const router = express.Router({ mergeParams: true });

router.use('/', auth);
router.use('/layers', layer);
router.use('/users', user);
