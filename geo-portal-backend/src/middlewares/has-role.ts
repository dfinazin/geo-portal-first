import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';

export const hasRole = (roles: number[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        const roleId = req.user?.role_id;
        if (!roleId && roleId !== 0) {
            res.send({ error: 'Роль не определена' });
            return;
        }
        if (!roles.includes(roleId)) {
            res.send({ error: 'Доступ запрещен' });
            return;
        }
        next();
    };
};
