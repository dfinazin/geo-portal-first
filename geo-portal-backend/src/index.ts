import express from 'express';
import mongoose from 'mongoose';
import { config } from './config';
import cookieParser from 'cookie-parser';
import { router } from './routes';
export const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api', router);

const backDBUrl = config.db.host;
const backPort = config.backend.port;

if (!backDBUrl) {
    throw new Error('База данных не задана');
} else {
    mongoose
        .connect(backDBUrl)
        .then(() => {
            app.listen(backPort, () => {
                console.log(`Server is started on PORT ${backPort}...`);
            });
        })
        .catch((error) => {
            console.log('Failed to connect to MongoDB:', error.message);
            console.log('Starting server without database connection...');
            app.listen(backPort, () => {
                console.log(
                    `Server has been started on port ${backPort} (without DB)...`,
                );
            });
        });
}
