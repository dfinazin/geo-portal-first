import jwt from 'jsonwebtoken';
import { config } from '../config';

const sign = config.backend.secret;

interface TokenData {
    id: string;
}

export const generateToken = (data: TokenData): string => {
    return jwt.sign(data, sign, { expiresIn: '10m' });
};
