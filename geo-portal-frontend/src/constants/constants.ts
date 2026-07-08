export const PROJECT_COLORS = {
    white: '#ffffff', ////alternative white: '#F7FBF5', #f6f6f6
    blue: '#0079c2', //alternative blue: '#2874B2', #2271b3
    grey: '#a5a5a6', //alternative grey: '#a5a8a6', #a5a5a5
    black: '#000000',
};

export const ROLE = {
    ADMIN: 0,
    USER: 1,
    GUEST: 2,
};

export const LAYER_TYPE = {
    OSM: 'OSM',
    WMS: 'WMS',
    GPX: 'GPX',
    XYZ: 'XYZ',
} as const;

export interface IUser {
    id?: string | null;
    login?: string | null;
    roleId: number;
    createdAt?: string | null;
}

export interface IRole {
    id: number;
    name: string;
}

export interface ILayer {
    id: string;
    title: string;
    description?: string;
    url?: string;
    type: keyof typeof LAYER_TYPE;
    color?: string;
    createdAt?: string | null;
    updatedAt?: string | null;
}
