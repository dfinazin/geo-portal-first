import { useEffect, useRef } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import XYZ from 'ol/source/XYZ';
import styled from 'styled-components';
import { Button, IconMui } from '../../../../components';
import { PROJECT_COLORS } from '../../../../constants/constants';

const MapContainer = ({
    className,
    onToggleSideBar,
    children,
}: {
    className?: string;
    onToggleSideBar: () => void;
    children: string;
}) => {
    const mapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mapRef.current) return;

        const map = new Map({
            target: mapRef.current,
            controls: [],
            layers: [
                new TileLayer({
                    source: new XYZ({
                        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                    }),
                }),
            ],
            view: new View({
                center: [11000000, 10000000],
                zoom: 4,
            }),
        });

        // Очистка при размонтировании компонента
        return () => {
            map.setTarget(undefined);
            map.dispose();
        };
    }, []);
    return (
        <div className={className} ref={mapRef}>
            <Button
                width="36px"
                opacity="0.5"
                title="Войти"
                color={PROJECT_COLORS.blue}
                onClick={onToggleSideBar}
            >
                <IconMui>{children}</IconMui>
            </Button>
        </div>
    );
};

export const MapContent = styled(MapContainer)`
    width: auto;
    height: 100%;
    flex-grow: 1;
    text-align: right;
    position: relative;
    & > button {
        position: absolute;
        top: 0;
        left: 0;
        z-index: 1;
    }
`;
