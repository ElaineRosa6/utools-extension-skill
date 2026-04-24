// Preload script - runs in Node.js context
// Expose safe services to the renderer process
const fs = require('fs');
const path = require('path');

window.services = {
  // Example: read a file safely
  readFile: (filePath) => {
    try {
      return fs.readFileSync(filePath, 'utf-8');
    } catch (err) {
      console.error('Read file failed:', err);
      return null;
    }
  },

  // Example: write a file safely
  writeFile: (filePath, content) => {
    try {
      fs.writeFileSync(filePath, content, 'utf-8');
      return true;
    } catch (err) {
      console.error('Write file failed:', err);
      return false;
    }
  },

  // Example: get platform-specific path
  getDataDir: () => {
    return path.join(utools.getPath('userData'), 'my-plugin');
  }
};

// Register plugin entry callback
utools.onPluginEnter((action) => {
  console.log('Plugin entered via preload:', action);
});
