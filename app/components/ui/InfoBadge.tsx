import styled from "styled-components";

interface IStyledInfoBadgeProps {
    $backgroundColor?: string
    $top?: number;
    $left?: number
}

export const InfoBadge = styled.div<IStyledInfoBadgeProps>`
    position: absolute;
    top: ${({$top}) => $top ? `${$top}%` : '0'};
    left: ${({$left}) => $left ? `${$left}%` : '0'};

    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 16px 32px 16px 16px;
    height: 128px;
    border-radius: 120px;
    user-select: none;
    color: white;

    background-color: ${({$backgroundColor}) => $backgroundColor || 'transparent'};

    @media (max-width: 1366px) {
       height: 96px;
       padding: 12px 24px 12px 12px;
    }

    @media (max-width: 1024px) {
        height: 80px;
        padding: 8px 16px 8px 8px;
    }

    @media (max-width: 768px) {
        height: 70px;
        padding: 5px;
    }
`;