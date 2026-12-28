/* Website version only: keeps a copy of the app on the device, so that it opens without a connection. */
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
