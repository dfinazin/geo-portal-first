import mongoose, { InferSchemaType } from 'mongoose';

const layerSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            unique: [true, 'Указанный слой уже существует'],
            validate: {
                validator: (value: string) => {
                    return value.length < 50;
                },
                message: 'Наименование слоя должно быть меньше 50 символов',
            },
        },
        description: {
            type: String,
            validate: {
                validator: (value: string) => {
                    return value.length < 255;
                },
                message: 'Описание слоя должно быть меньше 255 символов',
            },
        },
        url: {
            type: String,
        },
        type: {
            type: String,
            required: true,
            enum: ['OSM', 'WMS', 'GPX', 'XYZ'],
        },
        color: {
            type: String,
            validate: {
                validator: (value: string) => {
                    return /^#[0-9A-F]{3}$|^#[0-9A-F]{6}$/i.test(value);
                },
                message: 'Цвет должен быть в формате HEX #123 или #123456',
            },
            default: '#000000',
        },
    },
    { timestamps: true },
);

export type LayerSchemaType = Omit<
    InferSchemaType<typeof layerSchema>,
    keyof mongoose.DefaultTimestampProps
> &
    Partial<mongoose.DefaultTimestampProps>;

export const Layer = mongoose.model('Layer', layerSchema);
