import dotenv from 'dotenv';

dotenv.config({ path: './src/.env' });

export const config = {
    db: {
        host: process.env.GEO_PORTAL_DB_LOCAL,
    },
    backend: {
        root: process.env.BACKEND_ROOT || '/api',
        port: process.env.BACKEND_PORT || '3005',
        secret: process.env.JWT_SECRET || '3005',
    },
};
