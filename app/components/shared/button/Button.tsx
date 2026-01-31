"use client";

import { theme } from "@/app/constants";
import Link from "next/link";
import styled from "styled-components";

interface IStyledButtonProps {
  $backgroundColor?: string;
  $borderRadius?: number;
}

export const Button = styled.button<IStyledButtonProps>`
  padding: 15px 40px;
  cursor: pointer;
  background-color: ${({ $backgroundColor }) => $backgroundColor};
  border-radius: ${({ $borderRadius = 10 }) => `${$borderRadius}px`};
  z-index: 1;
  transition: transform 0.2s ease;

  &:active {
    transform: scale(0.96);
  }

  @media (max-width: 1024px) {
    padding: 12px 30px;
  }

  @media (max-width: 768px) {
    padding: 10px 24px;
    width: 100%;
    max-width: 300px;
  }
`;

interface IRedirectionButton {
  $hoverColor?: string;
}

export const RedirectionButton = styled(Link)<IRedirectionButton>`
  color: ${({ theme }) => theme.colors.common.white};
  font-family: ${({ theme }) => theme.fonts.grotesk};
  font-weight: ${({ theme }) => theme.fontWeight.semiBold};
  font-size: 20px;
  letter-spacing: 1.2px;
  transition: 0.2s;
  line-height: 150%;
  z-index: 1;
  text-decoration: none;

  &:hover {
    color: ${({ $hoverColor, theme }) => ($hoverColor ? $hoverColor : theme.colors.orange.main)};
  }

  @media (max-width: 1024px) {
    font-size: 18px;
  }

  @media (max-width: 768px) {
    font-size: 16px;
    letter-spacing: 1px;
  }
`;

interface ITransparentButtonProps {
  $borderColor?: string;
  $gap?: number;
}

export const TransparentButton = styled.button<ITransparentButtonProps>`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: ${({ $gap }) => ($gap ? `${$gap}px` : "5px")};
  height: 72px;
  padding: 10px 30px;
  cursor: pointer;
  background: transparent;
  z-index: 1;<img src={paths.apple} alt="Apple icon" />
            <div className={styles.leftSide}>
              <p className={styles.text}>Download on the</p>
              <p className={styles.store}>App Store</p>
            </div>
  transition: all 0.3s ease;
  border: ${({ theme, $borderColor }) =>
    `2px solid ${$borderColor === "orange" ? theme.colors.orange.main : "#ffffff33"}`};
  border-radius: 28px;

  &:hover {
    border-color: #ffffff;
  }

  @media (max-width: 1024px) {
    height: 64px;
    border-radius: 24px;
  }

  @media (max-width: 768px) {
    height: 56px;
    border-radius: 20px;
    padding: 8px 20px;
    width: 100%;
    max-width: 280px;
  }
`;
