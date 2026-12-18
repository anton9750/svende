// #config - The fithub-api-ts-sqlite backend (runs separately, see its own repo).
// Set VITE_API_BASE_URL (in .env.production) to the deployed backend's URL
// before building for GitHub Pages; it falls back to localhost for dev.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

// #helper - Image URLs come back as paths relative to the API's own /images route
export const resolveImageUrl = (url: string | null | undefined): string | null =>
    url ? `${API_BASE_URL}${url}` : null;
