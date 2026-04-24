# uTools Extension Skill

A Claude Code skill for building, developing, and publishing uTools plugins. Covers the full lifecycle: project scaffolding, API reference, feature implementation, debugging, packaging, and publishing.

## Quick Start

Invoke the skill in Claude Code:

```
/utools-extension-skill
```

Or describe what you want to build:

> "帮我创建一个 uTools 插件"
> "如何实现 ubrowser 自动化"
> "打包插件"

## What's Included

### Skill Definition

- `SKILL.md` — Main skill file with workflow, triggers, and capabilities
- `references/api-reference.md` — Complete uTools API documentation with examples
- `references/feature-config.md` — `plugin.json` configuration reference with all fields and patterns
- `references/packaging-guide.md` — Step-by-step guide for packaging and publishing

### Templates

| Template | Use Case | Structure |
|----------|----------|-----------|
| `templates/basic/` | Simple UI, no file system access | `plugin.json` + `index.html` + CSS/JS |
| `templates/with-preload/` | Needs Node.js (fs, path, http, crypto) | Adds `preload.js` for Node.js bridge |
| `templates/vue-plugin/` | Framework-based (Vue 3) | Full Vue 3 project with Vite + preload |

### Capabilities

| Capability | Trigger Examples |
|------------|-----------------|
| **Project Scaffolding** | "帮我创建一个 uTools 插件"、"scaffold a uTools plugin" |
| **API Reference** | "utools.db 怎么用"、"如何实现 ubrowser 自动化" |
| **Feature Implementation** | "实现一个 JSON 格式化插件"、"加一个翻译功能" |
| **Debug & Test** | "插件加载失败"、"F12 调试" |
| **Package & Publish** | "打包插件"、"发布到应用市场" |

## Workflow

```
Phase 1: Requirements → Plan
Phase 2: Scaffold
Phase 3: Implement
Phase 4: Debug
Phase 5: Package & Publish
```

### Plugin Types

| Need | Template |
|------|----------|
| Simple UI, no file system access | `templates/basic/` |
| Needs Node.js (fs, path, http, crypto) | `templates/with-preload/` |
| Framework-based (Vue/React) | Generate from scratch |

## Installation

### Global (Recommended)

Copy to Claude Code's global skills directory:

```bash
# macOS / Linux
cp -r utools_extension_skill ~/.claude/skills/utools-extension-skill

# Windows (PowerShell)
Copy-Item -Recurse utools_extension_skill $env:USERPROFILE\.claude\skills\utools-extension-skill
```

### Project-Local

Keep in your project's `skills/` directory and reference via Claude Code's project context.

## API Coverage

The skill references all major uTools APIs including:

- Events (`onPluginEnter`, `onPluginOut`)
- Window management (`setExpendHeight`, `hideMainWindow`)
- Clipboard (`copyText`, `getCopyedText`)
- Storage (`utools.db`, `utools.dbStorage`)
- Browser automation (`utools.ubrowser`)
- System tools (`shellOpenExternal`, `showNotification`)
- Image processing (`utools.sharp`)
- Media processing (`utools.ffmpeg`)
- Dynamic features (`setFeature`, `removeFeature`)
- Platform detection (`isMacOS`, `isWindows`, `isLinux`)

## License

MIT
