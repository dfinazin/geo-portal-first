import { ACTION_TYPE } from './action-type';
import type { ILayer } from '../constants/constants';

export const setLayers = (layers: ILayer[]) => ({
    type: ACTION_TYPE.SET_LAYERS,
    payload: layers,
});
