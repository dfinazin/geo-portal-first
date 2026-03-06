import InstanceType from 'mongoose';
import { User } from '../models/user';

// register

export const addUser = async (login: string, password: string) => {
    const user = await User.create({ login, password });
    return user;
};

// login

// logout

// delete

// update

// get all users

export const getUsers = async () => {
    const users = await User.find();
    console.log(users);
};
