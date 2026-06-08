//import { Button, IconMui } from '../../../../components';
import styled from 'styled-components';
//import { PROJECT_COLORS } from '../../../../constants/constants';

const SideBarContainer = ({ className }: { className?: string }) => {
    return <div className={className}></div>;
};

export const SideBar = styled(SideBarContainer)`
    background-color: red;
    width: 300px;
    height: 100%;
`;
