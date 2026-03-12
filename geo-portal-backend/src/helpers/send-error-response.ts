import { Response } from 'express';

export const sendErrorResponse = (res: Response, error: unknown, message: string) => {
    if (error instanceof Error) {
        res.send({
            error: error.message || message,
        });
    } else {
        res.send({ error: message });
    }
};
