import styled from 'styled-components';
import { PROJECT_COLORS } from '../../constants/constants';

export const H2 = styled.h2`
    margin: 16px 0;
    color: ${(props) => (props.color ? props.color : PROJECT_COLORS.black)}$;
`;
