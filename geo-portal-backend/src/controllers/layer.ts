import { Layer, LayerSchemaType } from '../models/layer';

// add layer

export const addLayer = async (layerData: LayerSchemaType) => {
    return Layer.create(layerData);
};

// edit layer

export const editLayer = async (id: string, layerData: LayerSchemaType) => {
    const newLayer = Layer.findByIdAndUpdate(id, layerData, {
        returnDocument: 'after',
    });
    return newLayer;
};

// delete layer

export const deleteLayer = async (id: string) => {
    return Layer.deleteOne({ _id: id });
};

// get layer

export const getLayer = async (id: string) => {
    return Layer.findById(id);
};

// get all layers

export const getLayers = async (
    search: string | undefined = '',
    limit: number = 0,
    page: number = 1,
) => {
    const [layers, count] = await Promise.all([
        Layer.find({
            $or: [
                { title: { $regex: search, $options: 'i' } },
                { url: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ],
        })
            .limit(limit)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 }),
        Layer.countDocuments({
            $or: [
                { title: { $regex: search, $options: 'i' } },
                { url: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ],
        }),
    ]);
    return {
        layers: layers,
        lastPage: Math.ceil(count / (limit || 1)),
    };
};
