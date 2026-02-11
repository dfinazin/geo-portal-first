import { PROJECT_COLORS } from './constants/constants';
import { IconMui } from './components/styled-icons';
import './fonts/font-mui.css';

export const App = () => {
    return (
        <>
            <button>
                <IconMui color={PROJECT_COLORS.blue}>layers</IconMui>
            </button>
        </>
    );
};
