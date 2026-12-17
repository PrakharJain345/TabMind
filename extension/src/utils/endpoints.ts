const devBuild = import.meta.env.MODE === 'development';

export const dashboardOrigin = devBuild
  ? 'http://localhost:3000'
  : 'https://tabmind-ivory.vercel.app';

export const apiBaseUrl = devBuild
  ? 'http://localhost:5000/api'
  : 'https://tabmind.onrender.com/api';
