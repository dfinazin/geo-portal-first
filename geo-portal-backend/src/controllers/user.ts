import { generateToken } from '../helpers/generate-token';
import { User } from '../models/user';
import bcrypt from 'bcrypt';

// register

export const addUser = async (login: string, password: string) => {
    const user = await User.create({ login, password });
    return user;
};

// login

export const login = async (login: string, password: string) => {
    const user = await User.findOne({ login });
    if (!user) {
        throw new Error('Пользователь не найден');
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
        throw new Error('Неверный пароль');
    }

    const token = generateToken({ id: user.id });

    return { user, token };
};

// logout

// delete

// update

// get all users

export const getUsers = async () => {
    const users = await User.find();
    console.log(users);
};
