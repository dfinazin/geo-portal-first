import type { InputHTMLAttributes } from 'react';
import styled from 'styled-components';
import { PROJECT_COLORS } from '../../constants/constants';

interface InputContainerProps extends InputHTMLAttributes<HTMLInputElement> {
    boxShadow?: string;
    fontSize?: string;
    width?: string;
}

const InputContainer = ({ className, ...props }: InputContainerProps) => {
    return <input className={className} {...props} />;
};

export const Input = styled(InputContainer)`
    height: 36px;
    border: 1px solid ${PROJECT_COLORS.grey};
    padding: 0 5px;
    border-radius: 6px;
    margin: 4px;
    box-shadow: ${(props) => props.boxShadow || 'none'};
    font-size: ${(props) => props.fontSize || '16px'};
    width: ${(props) => props.width};
`;
