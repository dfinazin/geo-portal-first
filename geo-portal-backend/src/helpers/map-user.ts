import InstanceType from 'mongoose';
import { User } from '../models/user';

interface IMapUser {
    id: string;
    login: string;
    roleId: number;
    createdAt: Date;
    updatedAt: Date;
}

export const mapUser = (user: InstanceType<typeof User>): IMapUser => {
    return {
        id: user.id,
        login: user.login,
        roleId: user.role_id,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
};
