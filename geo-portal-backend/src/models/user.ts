import mongoose from 'mongoose';
import { Role } from '../constants/roles';
const userSchema = new mongoose.Schema(
    {
        login: {
            type: String,
            required: true,
            unique: [true, 'Указанный логин уже существует'],
            minlength: [5, 'Логин должен содержать минимум 5 символов'],
            maxlength: [50, 'Логин не должен превышать 50 символов'],
        },
        password: {
            type: String,
            required: true,
            minlength: [8, 'Пароль должен содержать минимум 8 символов'],
            maxlength: [100, 'Пароль не должен превышать 100 символов'],
        },
        role_id: {
            type: Number,
            required: true,
            default: Role.USER,
            enum: Role, //Object.values(Role).filter(v => typeof v === 'number') as number[],
        },
    },
    { timestamps: true },
);

export const User = mongoose.model('User', userSchema);
