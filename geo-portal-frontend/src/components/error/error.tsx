import styled from 'styled-components';
import { H2 } from '../h2/h2';

const ErrorContainer = ({
    className,
    error,
}: {
    className?: string;
    error: string | null | undefined;
}) =>
    error && (
        <div className={className}>
            <div>
                <H2>Ошибка</H2>
            </div>
            <div>{error}</div>
        </div>
    );

export const Error = styled(ErrorContainer)`
    text-align: center;
`;
