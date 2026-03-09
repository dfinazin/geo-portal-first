import InstanceType from 'mongoose';
import { User, UserDocument } from '../models/user';

interface IMapUser {
    id: string;
    login: string;
    roleId: number;
    createdAt: Date;
    updatedAt: Date;
}

export const mapUser = (user: UserDocument): IMapUser => {
    return {
        id: user.id,
        login: user.login,
        roleId: user.role_id,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
};
