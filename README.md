# 李琛 · 个人学术主页

本网站基于开源 Jekyll 学术主页模板 [**luost26/academic-homepage**](https://github.com/luost26/academic-homepage)（MIT License）定制搭建，页面代码与排版由 **Gemini 4 Neon**（Google Antigravity）辅助生成，面向 GitHub Pages 免费托管与自动构建。

## 致谢与开源协议

- 模板来源：[luost26/academic-homepage](https://github.com/luost26/academic-homepage)（Author: Shitong Luo）
- 遵循原仓库 [MIT License](LICENSE)，页脚保留模板出处链接与大模型辅助署名。

## 日常更新说明

以后需要更新个人学术进展或新增论文时，只需编辑以下几个位置，提交并推送到 GitHub 后约 1–3 分钟即可自动生效：

1. **个人简介、教育背景、项目、专利、学术兼职**：编辑 `_data/profile.yml`
2. **新增学术动态 / 研究进展**：在 `_news/` 目录下新建一个 `.md` 文件（可配期刊封面图路径 `cover: /assets/images/journals/...`）
3. **新增发表论文**：在 `_publications/<年份>/` 目录下新建一个 `.md` 文件（设置 `selected: true` 可同步展示在首页“代表性论文”中，设置 `cover: /assets/images/covers/...` 可展示研究框架图或配图）
4. **更新“日常的我”（标签、随笔、表情包、喜欢的日常）**：编辑 `_data/daily.yml`
5. **更换头像**：替换 `assets/images/photos/cat_avatar.jpg` 或修改 `_data/profile.yml` 中的 `portrait_url`

## 部署到 GitHub Pages

1. 在 GitHub 上创建一个名为 `<你的GitHub用户名>.github.io` 的公开仓库（Public）。
2. 将本目录（`academic-homepage`）内的文件推送至该仓库的 `main` 分支。
3. 进入仓库 `Settings -> Pages`，在 `Build and deployment` 中选择 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`，保存即可上线。
