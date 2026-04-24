// Main script - runs in renderer process
// Node.js APIs are accessed via window.services (from preload.js)

utools.onPluginEnter((action) => {
  console.log('Plugin entered:', action);
  document.getElementById('info').textContent =
    'Type: ' + action.type + ' | Code: ' + action.code;
});

document.getElementById('action').addEventListener('click', () => {
  // Call Node.js service exposed via preload
  const dataDir = window.services.getDataDir();
  document.getElementById('info').textContent = 'Data dir: ' + dataDir;
});
