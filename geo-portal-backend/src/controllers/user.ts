import { Role } from '../constants/roles';
import { generateToken } from '../helpers/token';
import { User, UserSchemaType } from '../models/user';
import bcrypt from 'bcrypt';

// register

export const addUser = async (login: string, password: string) => {
    const user = await User.create({ login, password });
    const token = generateToken({ id: user.id });
    return { user, token };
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

// logout - реализован без контроллера в эндпойнте

// delete

export const deleteUser = (id: string) => {
    return User.deleteOne({ _id: id });
};

// edit

export const editUser = (id: string, userData: Partial<UserSchemaType>) => {
    return User.findByIdAndUpdate(id, userData, { returnDocument: 'after' });
};

// get all users

export const getUsers = async () => {
    const users = await User.find();
    return users;
};

// get all roles

export const getRoles = () => {
    return [
        {
            id: Role.ADMIN,
            name: 'Администратор',
        },
        {
            id: Role.USER,
            name: 'Пользователь',
        },
    ];
};
