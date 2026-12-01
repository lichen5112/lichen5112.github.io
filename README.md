# 李琛 · 个人学术主页（中英双语版）

本网站基于开源 Jekyll 学术主页模板 [**luost26/academic-homepage**](https://github.com/luost26/academic-homepage)（MIT License）定制搭建，支持**中英双语无缝切换**（中文位于根目录 `/`，英文位于 `/en/`），无需第三方 Jekyll 插件，完全兼容 GitHub Pages 自动构建。页面代码与排版由 **Gemini 4 Neon**（Google Antigravity）辅助生成。

## 致谢与开源协议

- 模板来源：[luost26/academic-homepage](https://github.com/luost26/academic-homepage)（Author: Shitong Luo）
- 遵循原仓库 [MIT License](LICENSE)，页脚保留模板出处链接与大模型辅助署名。

## 日常更新说明

以后需要更新个人学术进展或新增论文时，只需编辑对应文件并推送到 GitHub（约 1–3 分钟自动生效）：

1. **个人简介、教育背景、科研项目、专利、学术兼职**：中文编辑 `_data/profile.yml`，英文编辑 `_data/profile_en.yml`
2. **新增学术动态 / 研究进展**：在 `_news/` 目录下新建 `.md` 文件（同时填写中文 `title` 与英文 `title_en`，并可配期刊封面 `cover`）
3. **新增发表论文**：在 `_publications/<年份>/` 目录下新建 `.md` 文件（中英文页面共用同一份论文文件；中文论文可补充 `title_en`、`authors_en`、`pub_en`、`badges_en` 以便在英文页优雅展示）
4. **更新“日常的我 / Life”**：中文编辑 `_data/daily.yml`，英文编辑 `_data/daily_en.yml`
5. **更换头像**：替换 `assets/images/photos/cat_avatar.jpg` 或修改 `_data/profile.yml` 与 `_data/profile_en.yml` 中的 `portrait_url`

## 部署到 GitHub Pages

直接推送到 `<你的GitHub用户名>.github.io` 的 `main` 分支，GitHub Pages 会自动构建中英文两套页面：
- 中文主页：`https://<你的GitHub用户名>.github.io/`
- 英文主页：`https://<你的GitHub用户名>.github.io/en/`
