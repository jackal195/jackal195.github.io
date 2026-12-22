# [Jackal 的存档点](https://jackal195.github.io/)

用 Jekyll 和 GitHub Pages 发布的中文博客。提交到 main 后，GitHub 自动构建。部署结果可在 [Actions](https://github.com/jackal195/jackal195.github.io/actions) 查看。

## 发布一篇笔记

在 [新建文章](https://github.com/jackal195/jackal195.github.io/new/main/_posts) 页面填写文件名，例如 `2026-12-23-branch.md`。日期后使用唯一的英文短名，链接会是 `/notes/branch/`。

```markdown
---
title: 分支指令怎样修改 PC？
topic: 计算机组成
cover: cpu
summary: 用一条分支指令跟踪下一地址。
---

第一段写清问题。

## 推导

在这里写正文。
```

封面可选 cpu、graph、dice、video，也可以把自制 SVG 放进 assets，把不带扩展名的文件名填到 cover。分类、搜索和订阅会随文章自动更新。

## 更新路线

编辑 [roadmap.md](roadmap.md)，用相对站点根目录的链接引用文章。路线是人工整理的公开摘要，不自动读取 Mentor。

仓库和提交历史公开。私密草稿、个人日程和密钥应保存在仓库外。
