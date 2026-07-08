import type { ILayer } from '../constants/constants';
import { LAYER_TYPE } from '../constants/constants';

const initialLayersState: ILayer[] = [
    {
        id: '1',
        title: 'Open street map',
        description: 'https://www.openstreetmap.org',
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        type: LAYER_TYPE.XYZ,
    },
];
export const layersReduser = (
    state = initialLayersState,
    action: { type: string; payload?: ILayer[] },
) => {
    switch (action.type) {
        case 'SET_LAYERS':
            return action.payload || state;
        default:
            return state;
    }
};
