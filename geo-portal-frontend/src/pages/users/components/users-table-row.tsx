import styled from 'styled-components';
import { PROJECT_COLORS } from '../../../constants/constants';

interface IUsersTableRowProps extends React.HTMLAttributes<HTMLDivElement> {
    isheader?: string;
}

const UsersTableRowContainer = ({ className, ...props }: IUsersTableRowProps) => {
    return <div className={className} {...props}></div>;
};

export const UsersTableRow = styled(UsersTableRowContainer)`
    width: 440px;
    display: flex;
    height: ${(props) => (props.isheader ? '40px' : '32px')};
    align-items: center;
    font-weight: ${(props) => (props.isheader ? 'bold' : '')};
    border-radius: 8px;
    margin: 5px 0;
    border: ${(props) => (props.isheader ? '' : `1px solid ${PROJECT_COLORS.grey}`)};

    & > div {
        padding: 5px;
    }
    & .login-column {
        width: 150px;
    }
    & .reg-date-column {
        width: 95px;
        text-align: center;
    }
    & .role-column {
        width: 130px;
        text-align: center;
        height: 24px;
        margin-right: 6px;
        font-size: 16px;
        border-radius: 4px;
        border-color: ${PROJECT_COLORS.grey};
    }
`;
