const e = require('electron');
console.log('electron type:', typeof e);
if (typeof e === 'object' && e.app) {
  console.log('SUCCESS: app available');
  e.app.whenReady().then(() => { console.log('app ready, quitting'); e.app.quit(); });
} else {
  console.log('FAILED - typeof:', typeof e);
}
