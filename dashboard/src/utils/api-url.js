const defaultApiOrigin = import.meta.env.DEV
  ? 'http://localhost:5000'
  : 'https://tabmind.onrender.com';

const configuredUrl = import.meta.env.VITE_API_URL || defaultApiOrigin;
export const apiOrigin = new URL(configuredUrl).origin;
export const apiBaseUrl = `${apiOrigin}/api`;
