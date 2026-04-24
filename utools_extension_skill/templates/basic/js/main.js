// Main entry script
utools.onPluginEnter((action) => {
  console.log('Plugin entered:', action);
  document.getElementById('info').textContent =
    'Type: ' + action.type + ' | Code: ' + action.code;
});

utools.onPluginOut(() => {
  console.log('Plugin exiting');
});
