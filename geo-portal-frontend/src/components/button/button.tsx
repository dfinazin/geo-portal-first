import styled from 'styled-components';
import { PROJECT_COLORS } from '../../constants/constants';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonContainerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    opacity?: string;
    boxshadow?: string;
    fontSize?: string;
    width?: string;
    color?: string;
    height?: string;
    bordercolor?: string;
    margin?: string;
}

const ButtonContainer = ({ className, ...domProps }: ButtonContainerProps) => {
    return <button className={className} {...domProps}></button>;
};

export const Button = styled(ButtonContainer)`
    display: flex;
    margin: ${(props) => props.margin || '4px'};
    height: ${(props) => props.height || '36px'};
    width: ${(props) => props.width};
    background-color: ${PROJECT_COLORS.white};
    border-radius: 6px;
    justify-content: center;
    align-items: center;
    box-shadow: ${(props) => props.boxshadow || '0 4px 4px rgba(0, 0, 0, 0.25)'};
    opacity: ${(props) => props.opacity || 0.5};
    user-select: none;
    border: 1px solid ${(props) => props.bordercolor || PROJECT_COLORS.grey};
    padding: 0 0;
    font-size: ${(props) => props.fontSize || '16px'};
    color: ${(props) => props.color || PROJECT_COLORS.black};
    &:focus {
        outline: none;
    }
    &:hover:not(:disabled) {
        border: 1px solid ${PROJECT_COLORS.blue};
        color: ${PROJECT_COLORS.blue};
        opacity: 1;
        cursor: pointer;
        background-color: #f9f9f9;
    }
    &:active:not(:disabled) {
        color: ${PROJECT_COLORS.blue};
        box-shadow: 0 0 0 2px ${PROJECT_COLORS.blue}40;
    }
    &:focus-visible {
        border: 1px solid ${PROJECT_COLORS.blue};
        color: ${PROJECT_COLORS.grey};
        opacity: 1;
        cursor: pointer;
        background-color: #f9f9f9;
    }
    &:disabled {
        color: ${PROJECT_COLORS.grey};
        cursor: default;
    }
`;
