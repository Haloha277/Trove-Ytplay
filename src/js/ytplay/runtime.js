import { Capacitor } from '@capacitor/core';

export const isNativeYtPlay = Capacitor.isNativePlatform();
export const YTPLAY_WEB_ORIGIN = 'https://ytplay-bala-s-projects3.vercel.app';

export function getYtPlayApiUrl(path) {
  const base = isNativeYtPlay ? YTPLAY_WEB_ORIGIN : window.location.origin;
  return new URL(path, base).toString();
}
