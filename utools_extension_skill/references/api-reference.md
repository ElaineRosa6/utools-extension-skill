# uTools API Reference

Complete API documentation for uTools plugin development.

## 1. Events (事件)

### utools.onPluginEnter(callback)

Plugin entry callback, triggered when user activates the plugin.

```ts
utools.onPluginEnter((action) => {
  // action.type: 'text' | 'files' | 'window' | 'img' | 'regex' | 'over' | 'code' | 'json'
  // action.payload: content from user input or selection
  // action.code: the matched feature code
});
```

### utools.onPluginOut(callback)

Plugin exit callback, triggered when plugin is closed.

```ts
utools.onPluginOut(() => {
  // Clean up resources
});
```

## 2. Window (窗口)

### utools.setExpendHeight(height)

Set the plugin window height in pixels.

```ts
utools.setExpendHeight(400);
```

### utools.hideMainWindow()

Hide the plugin window.

```ts
utools.hideMainWindow();
```

### utools.outPlugin()

Exit the plugin.

```ts
utools.outPlugin();
```

### utools.isMainWindow()

Check if current window is the main window.

```ts
utools.isMainWindow(); // boolean
```

### utools.setWindowAlwaysOnTop(flag)

Set window always on top.

```ts
utools.setWindowAlwaysOnTop(true);
```

## 3. Copy (复制)

### utools.copyText(text)

Copy text to clipboard.

```ts
utools.copyText('hello world');
```

### utools.copyImage(imagePath)

Copy image to clipboard.

```ts
utools.copyImage('/path/to/image.png');
```

### utools.copyFile(filePath)

Copy file to clipboard.

```ts
utools.copyFile('/path/to/file.txt');
```

### utools.getCopyedText()

Read text from clipboard.

```ts
const text = utools.getCopyedText();
```

## 4. Input (输入框)

### utools.setSubInput(onChange, placeholder, isFocus)

Set sub input bar text and callback.

```ts
utools.setSubInput((action) => {
  console.log('input changed:', action.text);
}, 'Search...', true);
```

### utools.removeSubInput()

Remove sub input bar.

```ts
utools.removeSubInput();
```

### utools.setSubInputValue(text)

Set sub input value.

```ts
utools.setSubInputValue('hello');
```

## 5. System (系统)

### utools.showNotification(body[, clickFeatureCode])

Show system notification.

```ts
utools.showNotification('Operation completed', 'my-feature-code');
```

### utools.shellOpenPath(fullPath)

Open file/folder with system default app.

```ts
utools.shellOpenPath('C:\\Users\\Public\\Desktop\\test.txt');
```

### utools.shellTrashItem(fullPath)

Move file to trash.

```ts
utools.shellTrashItem('/path/to/file.txt');
```

### utools.shellShowItemInFolder(fullPath)

Show file in file explorer.

```ts
utools.shellShowItemInFolder('/path/to/file.txt');
```

### utools.shellOpenExternal(url)

Open URL with system default browser.

```ts
utools.shellOpenExternal('https://www.u-tools.cn');
```

### utools.shellBeep()

Play system beep sound.

```ts
utools.shellBeep();
```

### utools.getNativeId()

Get device unique ID.

```ts
const nativeId = utools.getNativeId();
```

### utools.getAppName()

Get plugin name.

```ts
console.log(utools.getAppName());
```

### utools.getAppVersion()

Get uTools app version.

```ts
console.log(utools.getAppVersion());
```

### utools.getPath(name)

Get special directory. name can be: `home`, `appData`, `userData`, `temp`, `exe`, `desktop`, `documents`, `downloads`, `music`, `pictures`, `videos`, `logs`.

```ts
const desktopPath = utools.getPath('desktop');
```

### utools.getFileIcon(filePath)

Get system file icon as base64 Data URL.

```ts
const icon = utools.getFileIcon('.txt');
const folderIcon = utools.getFileIcon('folder');
```

### utools.readCurrentFolderPath()

Get current file explorer path (async).

```ts
const path = await utools.readCurrentFolderPath();
```

### utools.readCurrentBrowserUrl()

Get current browser URL (async, not supported on Linux).

```ts
const url = await utools.readCurrentBrowserUrl();
```

### utools.isDev()

Check if running in development mode.

```ts
if (utools.isDev()) {
  console.log('Development environment');
}
```

### utools.isMacOS() / utools.isWindows() / utools.isLinux()

Platform detection.

```ts
if (utools.isWindows()) { /* ... */ }
```

## 6. Database (数据存储)

### utools.db.put(doc) / utools.db.promises.put(doc)

Create or update a document (max 1MB).

```ts
// Sync version
const doc = { _id: 'settings', theme: 'dark' };
const result = utools.db.put(doc);
if (result.ok) {
  doc._rev = result.rev; // Save revision for future updates
}

// Async version
const result = await utools.db.promises.put(doc);
```

### utools.db.get(id) / utools.db.promises.get(id)

Get document by ID.

```ts
const doc = utools.db.get('settings');
// or async
const doc = await utools.db.promises.get('settings');
```

### utools.db.remove(doc) / utools.db.promises.remove(doc)

Delete document.

```ts
utools.db.remove('settings');
// or async
await utools.db.promises.remove('settings');
```

### utools.db.allDocs([idStartsWith]) / utools.db.promises.allDocs()

Get all documents or filter by ID prefix.

```ts
const allDocs = utools.db.allDocs();
const prefixed = utools.db.allDocs('user/');
const byIds = utools.db.allDocs(['id1', 'id2']);
```

### utools.db.bulkDocs(docs) / utools.db.promises.bulkDocs(docs)

Batch create or update documents.

```ts
const results = utools.db.bulkDocs([
  { _id: 'user/1', name: 'Alice' },
  { _id: 'user/2', name: 'Bob' }
]);
```

### utools.db.postAttachment(id, attachment, type)

Store binary attachment (max 10MB).

```ts
const buffer = fs.readFileSync('/path/to/image.png');
utools.db.postAttachment('my-image', buffer, 'image/png');
```

### utools.db.getAttachment(id)

Get attachment.

```ts
const buffer = utools.db.getAttachment('my-image');
```

### utools.db.removeAttachment(id)

Remove attachment.

```ts
utools.db.removeAttachment('my-image');
```

### utools.dbStorage (localStorage-like API)

Simpler key-value storage alternative.

```ts
utools.dbStorage.setItem('key', 'value');
utools.dbStorage.getItem('key');
utools.dbStorage.removeItem('key');
utools.dbStorage.clear();
```

## 7. Dynamic Features (动态指令)

### utools.setFeature(feature, enterCallback[, exitCallback])

Add a feature at runtime.

```ts
utools.setFeature({
  code: 'dynamic-feature',
  explain: 'Dynamic feature',
  cmds: ['dynamic', 'test']
}, (action) => {
  console.log('Feature entered:', action);
});
```

### utools.removeFeature(code)

Remove a feature at runtime.

```ts
utools.removeFeature('dynamic-feature');
```

### utools features

Get all features.

```ts
const features = utools.features;
```

## 8. ubrowser (Browser Automation)

Built-in browser automation based on Electron.

```ts
await utools.ubrowser
  .goto('https://example.com')
  .wait('#username')
  .value('#username', 'user@example.com')
  .value('#password', 'secret')
  .click('#login-btn')
  .wait('.dashboard')
  .evaluate(() => document.title)
  .then((title) => console.log(title))
  .run();
```

Key methods:
- `.goto(url)` - Navigate to URL
- `.wait(selector|ms)` - Wait for element or time
- `.value(selector, val)` - Set input value
- `.click(selector)` - Click element
- `.evaluate(fn)` - Execute JS in page context
- `.type(selector, text)` - Type text into input
- `.exists(selector)` - Check element exists
- `.run()` - Execute the chain

Multiple tabs:

```ts
await utools.ubrowser
  .goto('https://a.com')
  .newtab()
  .goto('https://b.com')
  .run();
```

## 9. MCP Tools

uTools supports MCP (Model Context Protocol) tools.

```ts
// Check available tools
const tools = utools.mcpTools;
```

## 10. AI

Built-in AI capabilities.

```ts
// Check if AI is available
if (utools.ai) {
  // Use AI features
}
```

## 11. Sharp (Image Processing)

Built-in image processing based on [sharp](https://sharp.pixelplumbing.com/).

```ts
const result = await utools.sharp(inputBuffer)
  .resize(200, 200)
  .png()
  .toBuffer();
```

## 12. FFmpeg (Media Processing)

Built-in media processing.

```ts
// Use FFmpeg for video/audio processing
// Available as utools.ffmpeg
```

## 13. Simulate Keys (模拟按键)

```ts
utools.simulateKeyboardTap('c', 'control');
```

## 14. User (用户)

```ts
utools.getUserInfo(); // Get current user info
```

## 15. Screen (屏幕)

```ts
utools.screenCapture(); // Capture screen
```

## 16. Payment (用户付费)

```ts
utools.showPluginPayment(); // Show payment dialog
```
