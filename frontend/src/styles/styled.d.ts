
import "styled-components";
import { theme } from "./theme";

// #typescript - Extend styled-components DefaultTheme

type FitHubTheme = typeof theme;

declare module "styled-components" {
    export interface DefaultTheme extends FitHubTheme {}
}
