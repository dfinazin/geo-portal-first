import { useSelector } from 'react-redux';
import { selectUser } from '../../selectors';
import { Error } from '../error/error';

interface IPrivateContentProps extends React.HTMLAttributes<HTMLDivElement> {
    access: number[];
    serverErrorMessage?: string | null | undefined;
}

export const PrivateContent = ({
    children,
    access,
    serverErrorMessage,
}: IPrivateContentProps) => {
    const userRole = useSelector(selectUser).roleId;
    let errorMessage = '';
    if (!access.includes(userRole)) {
        errorMessage = serverErrorMessage || 'Доступ запрещен!';
    }
    return serverErrorMessage ? <Error error={errorMessage} /> : children;
};
