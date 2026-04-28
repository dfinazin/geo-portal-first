import styled from 'styled-components';
import { UserStatus } from './components';
import { PROJECT_COLORS } from '../../constants/constants';
import { IconMui } from '../';

const HeaderContainer = ({ className }: { className?: string }) => (
    <header className={className}>
        Шапка
        <UserStatus>
            <IconMui color={PROJECT_COLORS.blue}>login</IconMui>
        </UserStatus>
    </header>
);

export const Header = styled(HeaderContainer)`
    position: fixed;
    top: 0;
    right: 0;
    height: 48px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;
`;
