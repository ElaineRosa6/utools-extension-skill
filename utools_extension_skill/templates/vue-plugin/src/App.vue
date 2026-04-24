<template>
  <div class="app">
    <h1>{{ title }}</h1>
    <p v-if="actionInfo">Type: {{ actionInfo.type }} | Code: {{ actionInfo.code }}</p>
    <p v-else>Waiting for input...</p>
    <button @click="handleAction">Run Action</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const title = ref('Vue Plugin');
const actionInfo = ref(null);

const onPluginEnter = (action) => {
  actionInfo.value = action;
};

const handleAction = () => {
  if (window.services) {
    const dataDir = window.services.getDataDir();
    title.value = 'Data dir: ' + dataDir;
  } else {
    title.value = 'No services available';
  }
};

defineExpose({ onPluginEnter });
</script>

<style scoped>
.app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  padding: 16px;
}

h1 {
  font-size: 1.5rem;
  margin-bottom: 8px;
}

p {
  color: #666;
  margin-bottom: 16px;
}

button {
  padding: 8px 16px;
  background: #597ef7;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background: #3d65f5;
}
</style>
