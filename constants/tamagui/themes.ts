import {
  green,
  greenDark,
  red,
  redDark,
  yellow,
  yellowDark,
} from "@tamagui/colors";
import { createV5Theme, defaultChildrenThemes } from "@tamagui/config/v5";
import { v5ComponentThemes } from "@tamagui/themes/v5";

const darkPalette = [
  "hsla(0, 15%, 1%, 1)",
  "hsla(14, 14%, 6%, 1)",
  "hsla(29, 12%, 12%, 1)",
  "hsla(43, 11%, 17%, 1)",
  "hsla(58, 10%, 23%, 1)",
  "hsla(72, 8%, 28%, 1)",
  "hsla(87, 7%, 34%, 1)",
  "hsla(101, 6%, 39%, 1)",
  "hsla(116, 4%, 45%, 1)",
  "hsla(130, 3%, 50%, 1)",
  "hsla(0, 15%, 93%, 1)",
  "hsla(0, 15%, 99%, 1)",
];
const lightPalette = [
  "hsla(0, 15%, 99%, 1)",
  "hsla(14, 14%, 94%, 1)",
  "hsla(29, 12%, 88%, 1)",
  "hsla(43, 11%, 83%, 1)",
  "hsla(58, 10%, 77%, 1)",
  "hsla(72, 8%, 72%, 1)",
  "hsla(87, 7%, 66%, 1)",
  "hsla(101, 6%, 61%, 1)",
  "hsla(116, 4%, 55%, 1)",
  "hsla(130, 3%, 50%, 1)",
  "hsla(0, 15%, 15%, 1)",
  "hsla(0, 15%, 1%, 1)",
];

// Your custom accent color theme
const accentLight = {
  accent1: "hsla(109, 24%, 0%, 1)",
  accent2: "hsla(109, 24%, 7%, 1)",
  accent3: "hsla(109, 24%, 14%, 1)",
  accent4: "hsla(109, 24%, 22%, 1)",
  accent5: "hsla(109, 24%, 29%, 1)",
  accent6: "hsla(109, 24%, 36%, 1)",
  accent7: "hsla(109, 24%, 43%, 1)",
  accent8: "hsla(109, 24%, 51%, 1)",
  accent9: "hsla(109, 24%, 58%, 1)",
  accent10: "hsla(109, 24%, 65%, 1)",
  accent11: "hsla(250, 50%, 95%, 1)",
  accent12: "hsla(250, 50%, 95%, 1)",
};

const accentDark = {
  accent1: "hsla(109, 24%, 35%, 1)",
  accent2: "hsla(109, 24%, 38%, 1)",
  accent3: "hsla(109, 24%, 41%, 1)",
  accent4: "hsla(109, 24%, 43%, 1)",
  accent5: "hsla(109, 24%, 46%, 1)",
  accent6: "hsla(109, 24%, 49%, 1)",
  accent7: "hsla(109, 24%, 52%, 1)",
  accent8: "hsla(109, 24%, 54%, 1)",
  accent9: "hsla(109, 24%, 57%, 1)",
  accent10: "hsla(109, 24%, 60%, 1)",
  accent11: "hsla(250, 50%, 90%, 1)",
  accent12: "hsla(250, 50%, 95%, 1)",
};

const builtThemes = createV5Theme({
  darkPalette,
  lightPalette,
  componentThemes: v5ComponentThemes,
  childrenThemes: {
    // Include default color themes (blue, red, green, yellow, etc.)
    ...defaultChildrenThemes,

    // Your custom accent color
    accent: {
      light: accentLight,
      dark: accentDark,
    },
    input: {
      light: {
        background: "#f6f6f6",
      },
      dark: {
        background: "#1a1a1a",
      },
    },

    button: {
      light: {
        background: "hsla(109, 24%, 35%, 1)",
      },
      dark: {
        background: "#333333",
      },
    },

    // Semantic color themes for warnings, errors, and success states
    warning: {
      light: yellow,
      dark: yellowDark,
    },
    error: {
      light: red,
      dark: redDark,
    },
    success: {
      light: green,
      dark: greenDark,
    },
  },
});

export type Themes = typeof builtThemes;

// the process.env conditional here is optional but saves web client-side bundle
// size by leaving out themes JS. tamagui automatically hydrates themes from CSS
// back into JS for you, and the bundler plugins set TAMAGUI_ENVIRONMENT. so
// long as you are using the Vite, Next, Webpack plugins this should just work,
// but if not you can just export builtThemes directly as themes:
export const themes: Themes =
  process.env.TAMAGUI_ENVIRONMENT === "client" &&
  process.env.NODE_ENV === "production"
    ? ({} as any)
    : (builtThemes as any);
