import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { PROJECT_COLORS } from '../../../../constants/constants';
import styled from 'styled-components';

const UserStatusContainer = ({
    className,
    children,
}: {
    className?: string;
    children?: string | ReactNode;
}) => {
    return (
        <div className={className}>
            <Link to="/login"> {children} </Link>
        </div>
    );
};

export const UserStatus = styled(UserStatusContainer)`
    display: flex;
    margin: 4px;
    height: 36px;
    width: 36px;
    background-color: ${PROJECT_COLORS.white};
    border-radius: 6px;
    justify-content: center;
    align-items: center;
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
    opacity: 0.5;
    user-select: none;
    &:hover {
        border: 1px solid ${PROJECT_COLORS.blue};
        opacity: 1;
        cursor: pointer;
    }
`;
