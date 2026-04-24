// Preload script for Vue plugin
const fs = require('fs');
const path = require('path');

window.services = {
  readFile: (filePath) => {
    try {
      return fs.readFileSync(filePath, 'utf-8');
    } catch (err) {
      console.error('Read file failed:', err);
      return null;
    }
  },

  writeFile: (filePath, content) => {
    try {
      fs.writeFileSync(filePath, content, 'utf-8');
      return true;
    } catch (err) {
      console.error('Write file failed:', err);
      return false;
    }
  },

  getDataDir: () => {
    return path.join(utools.getPath('userData'), 'vue-plugin');
  }
};

utools.onPluginEnter((action) => {
  console.log('Vue plugin entered:', action);
  // Notify Vue app if it's ready
  if (window.__VUE_APP__) {
    window.__VUE_APP__.onPluginEnter(action);
  }
});
