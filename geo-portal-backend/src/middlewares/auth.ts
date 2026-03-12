import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../helpers/token';
import { User, UserSchemaType } from '../models/user';

export interface AuthRequest extends Request {
    user?: UserSchemaType;
}

export const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const tokenData = verifyToken(req.cookies.token);
        if (!tokenData) {
            res.send({ error: 'Аутентификация не пройдена' });
            return;
        }
        const user = await User.findOne({ _id: tokenData.id });
        if (!user) {
            res.send({ error: 'Аутентифицируемый пользователь не найден' });
            return;
        }
        req.user = user;
        next();
    } catch (error) {
        if (error instanceof Error) {
            res.send({
                error: error.message || 'Неизвестная ошибка Аутентификации',
            });
        } else {
            res.send({ error: 'Неизвестная ошибка Аутентификации' });
        }
        return;
    }
};
