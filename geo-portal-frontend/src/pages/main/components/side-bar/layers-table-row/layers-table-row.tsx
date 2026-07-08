import styled from 'styled-components';
import { PROJECT_COLORS, type ILayer } from '../../../../../constants/constants';
import { Button, IconMui } from '../../../../../components';

const LayersTableRowContainer = ({
    className,
    storeLayer,
}: {
    className?: string;
    storeLayer: ILayer;
}) => {
    return (
        <div className={className}>
            <div className="identify_part">
                <input type="checkbox"></input>
                <div className="layer_sympol"></div>
                <div title={storeLayer.description}>{storeLayer.title}</div>
            </div>
            <div className="actions_part">
                <Button // TODO: Кнопки доступны только зарегистрированных пользователей
                    title="Редактировать слой"
                    color={PROJECT_COLORS.blue}
                    height="20px"
                    bordercolor={PROJECT_COLORS.white}
                    boxshadow="none"
                    width="20px"
                    margin="2px"
                    onClick={() => {}}
                >
                    <IconMui fontSize="20px">edit</IconMui>
                </Button>
                <Button // TODO: Кнопки доступны только зарегистрированных пользователей
                    title="Удалить слой"
                    color={PROJECT_COLORS.blue}
                    height="20px"
                    bordercolor={PROJECT_COLORS.white}
                    boxshadow="none"
                    width="20px"
                    margin="2px"
                    onClick={() => {}}
                >
                    <IconMui fontSize="20px">delete_outline</IconMui>
                </Button>
            </div>
        </div>
    );
};

export const LayersTableRow = styled(LayersTableRowContainer)`
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 24px;
    width: 100%;
    & .identify_part {
        display: flex;
    }
    & .actions_part {
        display: flex;
    }
    & input {
        accent-color: ${PROJECT_COLORS.blue};
        margin: 0 10px;
    }
`;
