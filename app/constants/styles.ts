import "styled-components";

type ThemeType = typeof theme;

declare module "styled-components" {
  export interface DefaultTheme extends ThemeType {}
}

export const theme = {
  colors: {
    blue: {
      light: "#5255C3",
      medium: "#3C3CA9",
      dark: "#26286E",
    },
    orange: {
      soft: "#FD6721",
      main: "#F7611B",
    },
    common: {
      white: "#FFFFFF",
    },
  },
  fontWeight: {
    regular: 400,
    semiBold: 600,
    black: 900,
  },
  fonts: {
    gelica: "var(--font-gelica)",
    grotesk: "var(--font-sharp-grotesk)",
  },
} as const;

export type ITheme = typeof theme;
