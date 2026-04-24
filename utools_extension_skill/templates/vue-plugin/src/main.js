import { createApp } from 'vue';
import App from './App.vue';

const app = createApp(App);

// Expose app instance for preload communication
window.__VUE_APP__ = {
  onPluginEnter: (action) => {
    app.config.globalProperties.$onPluginEnter?.(action);
  }
};

app.mount('#app');
