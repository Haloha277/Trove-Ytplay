import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.haloha277.ytplay',
  appName: 'YTPlay',
  webDir: 'dist',
  server: {
    // The Android shell loads the deployed YTPlay origin so relative /api routes
    // continue to use the same production backend as the web application.
    url: 'https://ytplay-psi.vercel.app',
    cleartext: false,
    allowNavigation: [
      'ytplay-psi.vercel.app',
      'youtube.com',
      'www.youtube.com',
      'm.youtube.com',
      'youtu.be',
      'ytmusic-api-trove.vercel.app'
    ]
  }
};

export default config;
