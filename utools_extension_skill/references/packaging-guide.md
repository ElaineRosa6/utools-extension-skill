# Packaging & Publishing Guide

Step-by-step guide for packaging uTools plugins into `.upx` files and publishing to the app market.

## 1. Pre-Package Checklist

Before packaging, verify:

- [ ] `plugin.json` is valid JSON with all required fields
- [ ] `$schema` points to `https://www.u-tools.cn/schema/plugin.json`
- [ ] `version` is bumped from previous release
- [ ] `logo.png` exists and is 256x256 PNG format
- [ ] All `main`, `preload`, and asset paths are correct
- [ ] All features have unique `code` values
- [ ] No console errors in dev mode
- [ ] All files use UTF-8 encoding
- [ ] No hardcoded secrets or credentials
- [ ] Tested on target platforms (win32/darwin/linux)

## 2. Packaging to .upx

### Method 1: Developer Tools (Recommended)

1. Open uTools, search for `开发者工具` (Developer Tools)
2. Click "打包插件应用" (Package Plugin)
3. Select the plugin project directory
4. Set version number
5. Click "打包" (Package)
6. Output: `.upx` file in the project directory

### Method 2: Command Line

```bash
# The .upx file is essentially a renamed zip
# You can also package manually:
zip -r my-plugin.upx ./*
```

### Package Validation

After packaging, verify:

```bash
# .upx files are just zip files
unzip -l my-plugin.upx
# Check that all files are included
```

## 3. Publishing to App Market

### Step-by-step

1. **Login to Developer Center**
   - Visit uTools developer center
   - Login with your uTools account

2. **Create Plugin Entry**
   - Click "创建新插件" (Create New Plugin)
   - Fill in basic information

3. **Upload .upx**
   - Upload the packaged `.upx` file
   - System will validate the package

4. **Fill Details**
   - Plugin name (2-8 characters recommended)
   - Description (10-50 characters recommended)
   - Category and tags
   - Screenshots (at least 2, recommended 3-5)
   - Update log (for version updates)

5. **Submit for Review**
   - Review typically takes 3-7 business days
   - You'll be notified of the result

### Review Requirements

- Feature must be complete and functional
- No critical bugs
- Clean, usable interface
- Accurate description
- No prohibited content

### Common Rejection Reasons

- Incomplete functionality
- Inaccurate description
- UI/UX issues
- Prohibited content
- Security concerns

## 4. Version Updates

1. Update `version` in `plugin.json` (semver: x.x.x)
2. Update code and resources
3. Re-package to new `.upx`
4. Upload to Developer Center
5. Fill update log
6. Submit for review

### Version Naming Convention

```
0.0.1  → Initial release
0.1.0  → Minor feature additions
1.0.0  → First stable release
1.0.1  → Bug fix
1.1.0  → New feature
2.0.0  → Breaking change
```

## 5. Offline Distribution

For sharing without going through the app market:

1. Package as `.upx`
2. Share the file directly
3. Users install via Developer Tools → "安装插件应用" → select the `.upx` file

## 6. Team Plugin

For team development:

1. Configure team settings in Developer Center
2. Invite team members
3. Team members can contribute and publish
4. Version control via git, packaging via CI/CD

## 7. Troubleshooting

| Issue | Solution |
|-------|----------|
| Package fails | Check file paths in plugin.json |
| Review rejected | Read rejection reason, fix, resubmit |
| Plugin not visible after install | Check platform compatibility in plugin.json |
| Version update not showing | Verify version number is higher than current |
| Users report errors | Check encoding (must be UTF-8), verify all dependencies |
