---
name: utools-extension-skill
description: "Build, develop, and publish uTools plugins. Use when the user asks to create a uTools plugin, add features to an existing uTools plugin, query uTools APIs (utools.db, utools.ubrowser, utools.onPluginEnter, preload scripts, etc.), scaffold a uTools plugin project from scratch, debug or package a uTools plugin into .upx format, or migrate/upgrade a uTools plugin version. Covers the full lifecycle: project scaffolding, API reference lookup, feature implementation, debugging, packaging, and publishing."
license: MIT
---

# uTools Extension Skill

Build uTools plugin applications from concept to publication. Handles project scaffolding, API reference, full implementation, debugging, packaging (.upx), and app market publishing.

## Capabilities

| Capability | Trigger Examples |
|------------|-----------------|
| **Project Scaffolding** | "帮我创建一个 uTools 插件"、"scaffold a uTools plugin for..." |
| **API Reference** | "utools.db 怎么用"、"如何实现 ubrowser 自动化"、"preload 脚本怎么写" |
| **Feature Implementation** | "实现一个 JSON 格式化插件"、"加一个翻译功能" |
| **Debug & Test** | "插件加载失败"、"F12 调试"、"为什么 API 调用报错" |
| **Package & Publish** | "打包插件"、"发布到应用市场"、"如何更新版本" |

## Workflow

When building a uTools plugin, follow this sequence:

### Phase 1: Requirements → Plan

1. Ask clarifying questions if the request is vague:
   - What problem does the plugin solve?
   - What trigger type? (keyword, regex, file drop, window select, image)
   - Does it need Node.js access? (determines if `preload.js` is needed)
   - Target platforms? (win32 / darwin / linux)
2. Confirm the plugin type and features list.
3. Present a brief implementation plan before coding.

### Phase 2: Scaffold

Generate the project structure. Use the templates in `templates/` as starting points:

```
my-plugin/
├── plugin.json          # Core config (REQUIRED)
├── preload.js           # Preload script (optional, for Node.js access)
├── index.html           # Main UI
├── logo.png             # Icon 256x256 PNG (REQUIRED)
├── css/
│   └── style.css
├── js/
│   └── main.js
└── README.md
```

**Template selection rules:**

| Need | Template |
|------|----------|
| Simple UI, no file system access | `templates/basic/` |
| Needs Node.js (fs, path, http, crypto) | `templates/with-preload/` |
| Framework-based (Vue/React) | Generate from scratch |

### Phase 3: Implement

Key implementation rules:

1. **plugin.json first** — everything depends on this config
   - Always include `$schema` for IDE support: `"https://www.u-tools.cn/schema/plugin.json"`
   - `features[].cmds` defines how users trigger the plugin
   - Each feature needs: `code` (unique), `explain` (description), `cmds` (trigger list)

2. **preload.js** — Node.js bridge
   - Expose services on `window` object: `window.services = { ... }`
   - Register `utools.onPluginEnter` callback
   - Only use allowed Node.js modules: fs, path, http/https, crypto, child_process, electron

3. **index.html** — renderer process
   - No direct Node.js access (unless via preload)
   - Use uTools APIs via global `utools` object
   - Keep UI responsive; use `utools.setExpendHeight()` for dynamic height

4. **Feature-specific cmds patterns:**

```json
// Keyword trigger
{ "cmds": ["json", "format"] }

// Regex trigger
{ "cmds": [{ "type": "regex", "match": "/^\\d+$/", "label": "数字" }] }

// File trigger
{ "cmds": [{ "type": "files", "match": "/\\.(jpg|png|gif)$/", "label": "图片" }] }

// Window trigger
{ "cmds": [{ "type": "window", "match": { "app": ["code.exe"] } }] }

// Image trigger
{ "cmds": [{ "type": "img" }] }
```

### Phase 4: Debug

Common issues and fixes:

| Symptom | Cause | Fix |
|---------|-------|-----|
| Plugin won't load | Invalid plugin.json | Validate JSON syntax, check required fields |
| UI blank | Wrong `main` path | Verify relative path from plugin.json |
| `utools` undefined | Not running inside uTools | Test via uTools dev tools, not browser |
| Chinese garbled | Wrong encoding | Save all files as UTF-8 |
| API fails | preload not configured | Add `preload` field in plugin.json |

Debug workflow:
1. Install via uTools Developer Tools → "安装插件应用"
2. Press F12 → DevTools → Console
3. Check `console.log` output
4. Use `utools.showNotification()` for runtime checks

### Phase 5: Package & Publish

1. **Packaging:**
   - Open uTools Developer Tools
   - Select "打包插件应用"
   - Choose project directory
   - Output: `.upx` file

2. **Pre-publish checklist:**
   - [ ] plugin.json valid, version bumped
   - [ ] Logo is 256x256 PNG
   - [ ] All features work end-to-end
   - [ ] No console errors
   - [ ] UTF-8 encoding throughout
   - [ ] Description accurate
   - [ ] Screenshots ready

3. **Publish:**
   - Login to uTools Developer Center
   - Create new plugin entry
   - Upload .upx
   - Fill: name, description, category, tags, screenshots
   - Submit for review

4. **Version updates:**
   - Bump `version` in plugin.json
   - Re-package
   - Upload new .upx to Developer Center

## API Quick Reference

For detailed API docs, read `references/api-reference.md`.

### Core APIs

| API | Purpose |
|-----|---------|
| `utools.onPluginEnter(cb)` | Plugin entry callback, receives `action` with type + payload |
| `utools.onPluginOut(cb)` | Plugin exit callback, cleanup resources |
| `utools.setExpendHeight(px)` | Dynamically set window height |
| `utools.hideMainWindow()` | Hide the plugin window |
| `utools.outPlugin()` | Exit the plugin |
| `utools.copyText(text)` | Copy text to clipboard |
| `utools.getCopyedText()` | Read clipboard text |
| `utools.showNotification(msg)` | Show system notification |
| `utools.copyFile(src, dest)` | Copy file |

### Storage

| API | Purpose |
|-----|---------|
| `utools.db.put(doc)` | Save document (`{ _id, data }`) |
| `utools.db.get(id)` | Get document by ID |
| `utools.db.remove(id)` | Delete document |
| `utools.db.allDocs()` | Get all documents |

### Browser Automation

| API | Purpose |
|-----|---------|
| `utools.ubrowser.goto(url)` | Navigate to URL |
| `.wait(selector)` | Wait for element |
| `.value(selector, val)` | Set input value |
| `.click(selector)` | Click element |
| `.evaluate(fn)` | Execute JS in page |
| `.run()` | Execute chain |

### Built-in Tools

| Module | Purpose |
|--------|---------|
| `utools.sharp` | Image processing (resize, convert, compress) |
| `utools.ffmpeg` | Media processing (video/audio conversion, clip, merge) |

## Scripts

Supporting reference files in this skill:

- `references/api-reference.md` — Complete API documentation with examples for all uTools APIs
- `references/packaging-guide.md` — Step-by-step guide for packaging to .upx and publishing to the app market
- `references/feature-config.md` — Detailed plugin.json configuration reference with all fields and patterns

## Templates

Project templates for scaffolding:

- `templates/basic/` — Minimal plugin (plugin.json + index.html + logo placeholder)
- `templates/with-preload/` — Plugin with preload.js for Node.js access
- `templates/vue-plugin/` — Vue 3 based plugin project

## Limitations

- uTools plugins run on Electron — all standard Electron security considerations apply
- The `preload.js` runs in a Node.js context; avoid exposing unsafe methods to renderer
- Browser automation (`ubrowser`) runs in a separate Chromium instance; cannot interact with the main uTools UI
- Built-in `sharp` and `ffmpeg` modules are available but may not have full feature parity with standalone versions
- Plugin inter-communication should use `utools.db` as a message bus, not direct IPC
- uTools app market review typically takes 3-7 business days
