import { Layer, LayerSchemaType } from '../models/layer';

// add layer

export const addLayer = async (layerData: LayerSchemaType) => {
    try {
        await Layer.create(layerData);
        console.log('layers saved in db');
        return { layer: layerData, error: null };
    } catch (error) {
        if (error instanceof Error) {
            console.log('Validation error:', error.message);
            return { layer: null, error: error.message };
        }
    }
};

// update layer

// delete layer

// get all layers

export const getLayers = async () => {
    const layers = await Layer.find();
    console.log(layers);
    return layers;
};
