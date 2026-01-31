import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
    :root {
        --color-blue-light: ${({ theme }) => theme.colors.blue.light};
        --color-blue-medium: ${({ theme }) => theme.colors.blue.medium};
        --color-blue-dark: ${({ theme }) => theme.colors.blue.dark};
        
        --color-orange-soft: ${({ theme }) => theme.colors.orange.soft};
        --color-orange-main: ${({ theme }) => theme.colors.orange.main};
        
        --color-white: ${({ theme }) => theme.colors.common.white};

        --font-weight-regular: ${({ theme }) => theme.fontWeight.regular};
        --font-weight-semibold: ${({ theme }) => theme.fontWeight.semiBold};
        --font-weight-black: ${({ theme }) => theme.fontWeight.black};

        --font-gelica: ${({ theme }) => theme.fonts.gelica};
        --font-grotesk: ${({ theme }) => theme.fonts.grotesk};
    }
`;
