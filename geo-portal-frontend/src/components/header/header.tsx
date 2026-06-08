import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
//import { UserStatus } from './components';
import { Button } from '../';
import { PROJECT_COLORS, ROLE } from '../../constants/constants';
import { IconMui } from '../';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser } from '../../selectors';
import { logoutUser } from '../../actions';
//import { setUser } from '../../actions';

const HeaderContainer = ({ className }: { className?: string }) => {
    const userStoreData = useSelector(selectUser);
    const dispatch = useDispatch();
    const onClickLogout = () => {
        sessionStorage.removeItem('userData');
        dispatch(logoutUser());
    };
    const location = useLocation();

    return (
        <header className={className}>
            <div>
                {location.pathname !== '/' && (
                    <Link to="/">
                        <Button
                            width="36px"
                            opacity="0.5"
                            title="Карта"
                            color={PROJECT_COLORS.blue}
                        >
                            <IconMui>map</IconMui>
                        </Button>
                    </Link>
                )}
            </div>
            <div>
                {location.pathname !== '/users' &&
                    userStoreData.roleId === ROLE.ADMIN && (
                        <Link to="/users">
                            <Button
                                width="36px"
                                opacity="0.5"
                                title="Пользователи"
                                color={PROJECT_COLORS.blue}
                            >
                                <IconMui>people</IconMui>
                            </Button>
                        </Link>
                    )}
                <Link to="/login">
                    {userStoreData.roleId === ROLE.GUEST ? (
                        <Button
                            width="36px"
                            opacity="0.5"
                            title="Войти"
                            color={PROJECT_COLORS.blue}
                        >
                            <IconMui>login</IconMui>
                        </Button>
                    ) : (
                        <Button
                            width="36px"
                            opacity="0.5"
                            title="Выйти"
                            color={PROJECT_COLORS.blue}
                            onClick={onClickLogout}
                        >
                            <IconMui>logout</IconMui>
                        </Button>
                    )}
                </Link>
            </div>
        </header>
    );
};

export const Header = styled(HeaderContainer)`
    position: fixed;
    top: 0;
    right: 0;
    width: 100%;
    height: 48px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    z-index: 10;
    pointer-events: none;
    & > div {
        display: flex;
    }
    & > button,
    a,
    input {
        pointer-events: auto;
    }
`;
