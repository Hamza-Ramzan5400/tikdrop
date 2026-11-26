import { tikwmProvider } from "./tikwm";
import type { MediaProvider } from "./types";
// Swap providers here (e.g. a paid RapidAPI provider) without touching UI/API routes.
export const provider: MediaProvider = tikwmProvider;
export * from "./types";
