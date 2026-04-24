# plugin.json Configuration Reference

Complete reference for uTools plugin configuration file.

## Schema

Always include `$schema` at the top for IDE support:

```json
{
  "$schema": "https://www.u-tools.cn/schema/plugin.json"
}
```

## Required Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Plugin name, 2-8 characters recommended |
| `version` | string | Yes | Version in semver format: x.x.x |
| `description` | string | Yes | Short description, 10-50 characters |
| `author` | string | Yes | Developer name |
| `logo` | string | Yes | Icon file path (256x256 PNG) |
| `main` | string | Yes | Main entry file (HTML or JS) |

## Optional Fields

| Field | Type | Description |
|-------|------|-------------|
| `homepage` | string | Project homepage URL |
| `platform` | string[] | Supported platforms: `win32`, `darwin`, `linux` |
| `preload` | string | Preload script path for Node.js access |
| `features` | array | Feature definitions (triggers) |
| `hasUI` | boolean | Whether plugin has UI (default: true) |
| `pluginSetting` | object | Plugin settings configuration |

## Features Configuration

Each feature defines a capability of the plugin:

```json
{
  "features": [
    {
      "code": "unique_identifier",
      "explain": "What this feature does",
      "icon": "icons/feature.png",
      "cmds": ["keyword1", "keyword2"]
    }
  ]
}
```

### Feature Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `code` | string | Yes | Unique feature identifier |
| "explain" | string | Yes | Feature description shown in UI |
| `icon` | string | No | Feature icon (128x128 PNG) |
| `cmds` | array | Yes | Trigger commands |

## cmds Trigger Types

### 1. Keyword Trigger (string)

Simple text match.

```json
{ "cmds": ["hello", "你好", "greeting"] }
```

### 2. Regex Trigger (object)

Matches user input against a regex pattern.

```json
{
  "cmds": [
    {
      "type": "regex",
      "match": "/^\\d+\\.\\d+\\.\\d+$/",
      "label": "版本号"
    }
  ]
}
```

### 3. File Trigger (object)

Triggers when user drops files matching a pattern.

```json
{
  "cmds": [
    {
      "type": "files",
      "match": "/\\.(jpg|png|gif|webp)$/",
      "label": "图片文件"
    }
  ]
}
```

### 4. Window Trigger (object)

Triggers when user selects a specific application window.

```json
{
  "cmds": [
    {
      "type": "window",
      "match": {
        "app": ["code.exe", "vscode.exe"]
      }
    }
  ]
}
```

### 5. Image Trigger (object)

Triggers when user selects/drops an image.

```json
{ "cmds": [{ "type": "img" }] }
```

### 6. Mixed Triggers

Combine multiple trigger types in one feature.

```json
{
  "cmds": [
    "json",
    "format",
    {
      "type": "regex",
      "match": "/^[\\s\\S]*\\{[\\s\\S]*\\}$/",
      "label": "JSON 文本"
    }
  ]
}
```

## Complete Example

```json
{
  "$schema": "https://www.u-tools.cn/schema/plugin.json",
  "name": "JSON Formatter",
  "version": "1.2.0",
  "description": "Format and validate JSON text",
  "author": "Your Name",
  "homepage": "https://github.com/you/json-formatter",
  "logo": "logo.png",
  "main": "index.html",
  "preload": "preload.js",
  "platform": ["win32", "darwin", "linux"],
  "features": [
    {
      "code": "format-json",
      "explain": "Format JSON text",
      "icon": "icons/format.png",
      "cmds": [
        "json",
        "format",
        "格式化",
        {
          "type": "regex",
          "match": "/^[\\s\\S]*\\{[\\s\\S]*\\}$/",
          "label": "JSON 文本"
        }
      ]
    },
    {
      "code": "json-file",
      "explain": "Format JSON file",
      "icon": "icons/file.png",
      "cmds": [
        {
          "type": "files",
          "match": "/\\.json$/",
          "label": "JSON 文件"
        }
      ]
    }
  ]
}
```

## Common Patterns

### Search/Utility Tool

```json
{
  "features": [
    {
      "code": "search",
      "explain": "Search tool",
      "cmds": ["search", "tool"]
    }
  ]
}
```

### File Processor

```json
{
  "features": [
    {
      "code": "process-file",
      "explain": "Process selected files",
      "cmds": [
        {
          "type": "files",
          "match": "/\\.(jpg|png)$/",
          "label": "图片"
        }
      ]
    }
  ]
}
```

### Background Plugin (no UI)

```json
{
  "hasUI": false,
  "preload": "preload.js",
  "features": [
    {
      "code": "background-task",
      "explain": "Runs in background",
      "cmds": ["task", "run"]
    }
  ]
}
```
