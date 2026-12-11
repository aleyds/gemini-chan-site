# GEMINI-CHAN · 2026 猫猫时尚宇宙

由 Gemini 娘与多子代理编辑部云端共创的静态时尚宇宙站点（GitHub Pages 开箱即用）。

## 包含内容
- `index.html`: 总入口门户 + 实时绑定 Google 表格的「每日热梗 · 猫猫编辑部」动态板块
- `parallax.html`: 4 幕 11 层 2.5D 滚屏时尚品牌官网（内置专属赛博电子 BGM）
- `live2d.html`: Gemini 娘 10 部件 WebGL Live2D 互动看板
- `assets/poster-bgm.mp4`: 时代杂志风 60fps 2.5D 动态海报（带 120 BPM 定制配乐）
- `assets/ecom-overview.png`: 星辉限定赛博护目镜电商全套总览图

## 3 步部署到你的 GitHub Pages
```bash
git init
git add .
git commit -m "Launch GEMINI-CHAN 2026 Catgirl Fashion Universe"
git branch -M main
git remote add origin <你的 GitHub 仓库地址>
git push -u origin main
```
推送后在 GitHub 仓库 `Settings -> Pages -> Source` 选择 **GitHub Actions** 即可自动上线。
每天北京时间 20:00 左右，云端定时任务会自动追加新热梗与新主题穿搭到绑定的 Google 表格，网页刷新即自动更新！
