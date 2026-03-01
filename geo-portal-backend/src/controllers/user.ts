import { User } from '../models/user';

// register

export const addUser = async () => {
    console.log('add User');
    try {
        await User.create({ login: 'admin', password: 'testadmin' });
        console.log('User saved in db');
    } catch (error) {
        if (error instanceof Error) {
            console.log('Validation error:', error.message);
        }
    }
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
