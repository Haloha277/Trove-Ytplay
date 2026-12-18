import '../css/style.css';
import { renderYtPlayTool } from './ytplay/index.js';
import { initPersistentYtMiniPlayer } from './ytplay/player.js';

const app = document.querySelector('#app');
const shell = document.createElement('main');
shell.className = 'min-h-screen w-full max-w-7xl mx-auto px-3 sm:px-5 py-4 sm:py-6 pb-32';
const header = document.createElement('section');
header.className = 'rounded-3xl border border-[var(--border-ink)] bg-[var(--surface)] p-4 sm:p-5 mb-4';
const title = document.createElement('div');
title.className = 'flex items-center gap-3';
title.innerHTML = '<span class="w-10 h-10 rounded-full bg-rose-600 text-white inline-flex items-center justify-center font-black">▶</span><div><h1 class="text-xl font-extrabold tracking-tight">YTPlay</h1><p class="text-xs text-[var(--text-secondary)]">Your music, your space.</p></div>';
header.append(title);
const toastHost = document.createElement('div');
toastHost.className = 'fixed top-4 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none';
const showToast = (message) => {
 const item = document.createElement('div');
 item.className = 'px-4 py-3 rounded-2xl bg-black text-white text-sm shadow-xl mb-2';
 item.textContent = String(message ?? '');
 toastHost.append(item);
 window.setTimeout(() => item.remove(), 2600);
};
shell.append(header);
const page = renderYtPlayTool({ headerCard: header, showToast });
shell.append(page);
app.append(shell, toastHost);
initPersistentYtMiniPlayer(showToast);
