import mongoose, { InferSchemaType } from 'mongoose';
import { Role } from '../constants/roles';
import bcrypt from 'bcrypt';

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
            required: [true, 'Пароль обязателен для заполнения'],
            validate: [
                {
                    validator: (value: string) => {
                        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]*$/.test(
                            value,
                        );
                    },
                    message:
                        'Пароль должен содержать минимум одну строчную букву, одну заглавную букву, одну цифру и один специальный символ (@$!%*?&)',
                },
            ],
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

userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }
    const hashedPassword = await bcrypt.hash(this.password, 10);
    this.password = hashedPassword;
});
export type UserSchemaType = InferSchemaType<typeof userSchema> & { id: string };
export const User = mongoose.model('User', userSchema);
