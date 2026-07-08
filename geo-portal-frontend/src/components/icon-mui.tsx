import styled from 'styled-components';
//import { PROJECT_COLORS } from '../constants/constants';

interface IconProps {
    children: string;
    color?: string;
    hoverColor?: string;
    fontFamily?:
        | 'MaterialIcons'
        | 'MaterialIconsOutlined'
        | 'MaterialIconsRound'
        | 'MaterialIconsSharp'
        | 'MaterialIconsTwoTone';
    fontSize?: string;
}

const StyledIcons = styled.span<IconProps>`
    font-family: ${(props) => props.fontFamily || 'MaterialIconsRound'};
    font-size: ${(props) => props.fontSize || '24px'};
    line-height: 1;
`;
/*color: ${(props) => props.color || PROJECT_COLORS.blue};
    &:hover {
        color: ${(props) => props.hoverColor || PROJECT_COLORS.grey};
    }
*/

export const IconMui = ({
    children,
    color,
    hoverColor,
    fontFamily,
    fontSize,
}: IconProps) => {
    return (
        <StyledIcons
            color={color}
            hoverColor={hoverColor}
            fontFamily={fontFamily}
            fontSize={fontSize}
        >
            {children}
        </StyledIcons>
    );
};
