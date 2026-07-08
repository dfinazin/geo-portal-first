import { H2, Button, IconMui } from '../../../../components';
import styled from 'styled-components';
import { selectLayers } from '../../../../selectors';
import { useDispatch, useSelector } from 'react-redux';
import { request } from '../../../../utiles';
import { setLayers } from '../../../../actions';
//import { BackendConnectedTest } from '../../../../components';
import { useEffect } from 'react';
import { PROJECT_COLORS } from '../../../../constants/constants';
import { LayersTableRow } from './layers-table-row/layers-table-row';

const SideBarContainer = ({ className }: { className?: string }) => {
    const layersStoreList = useSelector(selectLayers);
    const dispatch = useDispatch();
    useEffect(() => {
        const layersServerData = request('/api/layers').then(
            ({ error, layersData }) => {
                if (error) {
                    console.log(error);
                }
                if (layersData.layers) {
                    dispatch(setLayers(layersData.layers));
                    console.log(
                        'layersStoreList',
                        layersStoreList,
                        'layersServerData',
                        layersServerData,
                    );
                }
            },
        );
    }, []);

    return (
        <div className={className}>
            {/* <BackendConnectedTest /> */}
            <div className="layers_header">
                <H2>Слои</H2>
                <Button // TODO кнопка должна быть видна только для залогиненых пользователей, кнопка открывает окно/страницу добавления слоя
                    title="Добавить слой"
                    color={PROJECT_COLORS.blue}
                    height="36px"
                    bordercolor={PROJECT_COLORS.white}
                    boxshadow="none"
                    width="36px"
                    onClick={() => {}}
                >
                    <IconMui>library_add</IconMui>
                </Button>
            </div>
            {layersStoreList.map((storeLayer) => (
                <LayersTableRow
                    storeLayer={storeLayer}
                    key={storeLayer.id}
                ></LayersTableRow>
            ))}
        </div>
    );
};

export const SideBar = styled(SideBarContainer)`
    width: 300px;
    height: 100%;
    & .layers_header {
        color: ${PROJECT_COLORS.blue};
        margin: 0 0 0 10px;
        display: flex;
        height: 48px;
        align-items: center;
        justify-content: space-between;
    }
`;
