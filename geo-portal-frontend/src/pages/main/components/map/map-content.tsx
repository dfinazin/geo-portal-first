import { useEffect, useRef } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import XYZ from 'ol/source/XYZ';
import styled from 'styled-components';
import { Button, IconMui } from '../../../../components';
import { PROJECT_COLORS } from '../../../../constants/constants';
import { useSelector } from 'react-redux';
import { selectLayers } from '../../../../selectors';
import { OSM } from 'ol/source';

const MapContainer = ({
    className,
    onToggleSideBar,
    isSideBarOpen,
}: {
    className?: string;
    onToggleSideBar: () => void;
    isSideBarOpen: boolean;
}) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const layersStoreList = useSelector(selectLayers);

    useEffect(() => {
        if (!mapRef.current) return;

        const map = new Map({
            target: mapRef.current,
            controls: [],
            view: new View({
                center: [11000000, 10000000],
                zoom: 4,
            }),
        });

        let testLayer;
        if (layersStoreList[0]?.type) {
            switch (layersStoreList[0].type) {
                case 'XYZ':
                    testLayer = new TileLayer({
                        source: new XYZ({
                            url: layersStoreList[0].url,
                        }),
                    });
                    map.addLayer(testLayer);
                    break;
                case 'OSM':
                    testLayer = new TileLayer({
                        source: new OSM(),
                    });
                    map.addLayer(testLayer);
                    break;
                default:
                    break;
            }
        }
        // Очистка при размонтировании компонента
        return () => {
            map.setTarget(undefined);
            map.dispose();
        };
    }, [layersStoreList]);
    return (
        <div className={className} ref={mapRef}>
            <Button
                width="36px"
                opacity="0.5"
                title={isSideBarOpen ? 'Закрыть' : 'Меню'}
                color={PROJECT_COLORS.blue}
                onClick={onToggleSideBar}
            >
                <IconMui>{isSideBarOpen ? 'close' : 'menu'}</IconMui>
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
