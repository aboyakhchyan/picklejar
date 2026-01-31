"use client";

import styled from "styled-components";

interface IStyledTitleProps {
  $color?: string;
  $fontSize?: number;
  $width?: number;
}

export const Title = styled.h1<IStyledTitleProps>`
  font-style: 20;
  line-height: 95%;
  letter-spacing: 2px;
  text-transform: uppercase;
  text-align: center;
  font-weight: ${({ theme }) => theme.fontWeight.black};
  font-family: ${({ theme }) => theme.fonts.grotesk};
  color: ${({ theme, $color }) => ($color === "orange" ? theme.colors.orange.main : theme.colors.common.white)};
  font-size: ${({ $fontSize }) => `${$fontSize}px`};
  width: ${({ $width }) => `${$width}px`};
  z-index: 1;

 @media (max-width: 1366px) {
    font-size: ${({ $fontSize = 48 }) => `${$fontSize * 0.85}px`};
    max-width: 90%;
  }

  @media (max-width: 1024px) {
    font-size: ${({ $fontSize = 48 }) => `${$fontSize * 0.7}px`};
  }

  @media (max-width: 768px) {
    font-size: ${({ $fontSize = 48 }) => `${$fontSize * 0.3}px`}; 
    line-height: 105%;
    padding: 0 16px;
`;

export const SubTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.gelica};
  font-size: clamp(24px, 4vw, 40px);
  line-height: 120%;
  z-index: 1;
  position: relative;
  color: ${({ theme }) => theme.colors.common.white};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  text-align: center;

  @media (max-width: 1366px) {
    font-size: 34px;
  }

  @media (max-width: 1024px) {
    font-size: 28px;
    max-width: 90%;
    margin: 0 auto;
  }

  @media (max-width: 768px) {
    font-size: 22px;
    line-height: 130%;
    padding: 0 10px;
  }
`;