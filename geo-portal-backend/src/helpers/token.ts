import jwt from 'jsonwebtoken';
import { config } from '../config';

const sign = config.backend.secret;

interface TokenData {
    id: string;
}

export const generateToken = (data: TokenData): string => {
    return jwt.sign(data, sign, { expiresIn: '10m' });
};

export const verifyToken = (token: string): TokenData | null => {
    try {
        const decodedTocen = jwt.verify(token, sign) as TokenData;
        return decodedTocen;
    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        } else console.log('Неизвестная ошибка верификации токена');
        return null;
    }
};
