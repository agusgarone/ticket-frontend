/* eslint-disable @typescript-eslint/no-empty-object-type */
import { defaultConfig } from "@tamagui/config/v5";
import { createTamagui } from "tamagui";
import { themes } from "./themes";

export const config = createTamagui({
  ...defaultConfig,
  themes,
});

export type Conf = typeof config;

declare module "tamagui" {
  interface TamaguiCustomConfig extends Conf {}
}

export default config;
