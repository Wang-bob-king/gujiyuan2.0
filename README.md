# 金城幻境 · 原画微观系统

> 粒子星球级微观影像可视化 App，支持手势识别、PWA 离线运行、手机全屏安装。

---

## 📦 文件清单

| 文件 | 作用 |
|------|------|
| `index.html` | 主程序，已加入手机适配 + PWA |
| `manifest.json` | App 配置（图标、名称、全屏） |
| `sw.js` | 让 App 能离线缓存运行 |
| `icon.svg` | 桌面图标（粒子星球样式） |
| `README.md` | 详细部署步骤说明（本文件） |

---

## 🚀 部署到 GitHub Pages（推荐，完全免费）

### 第一步：创建 GitHub 仓库

1. 登录 [github.com](https://github.com)，点击右上角 **+** → **New repository**
2. 仓库名称填写：`gujiyuan`（或任意英文名）
3. 勾选 **Public**（公开），其余保持默认
4. 点击 **Create repository**

### 第二步：上传全部 5 个文件

方式一（网页上传，最简单）：
1. 进入刚创建的仓库页面
2. 点击 **Add file** → **Upload files**
3. 把 5 个文件全部拖入上传区域
4. 填写提交说明（如 `初次上传`），点击 **Commit changes**

方式二（Git 命令行）：
```bash
git clone https://github.com/你的用户名/gujiyuan.git
cd gujiyuan
# 将 5 个文件复制到此目录
git add .
git commit -m "初次上传"
git push origin main
```

### 第三步：开启 GitHub Pages

1. 进入仓库 → 点击顶部 **Settings** 标签
2. 左侧菜单找到 **Pages**
3. Source 选择 **Deploy from a branch**
4. Branch 选择 **main**，文件夹选 **/ (root)**
5. 点击 **Save**
6. 等待约 1 分钟，页面顶部会显示你的访问地址：
   ```
   https://你的用户名.github.io/gujiyuan/
   ```

---

## 📱 安装为手机 App（PWA）

### iPhone / iPad (Safari)
1. 用 Safari 打开上面的 GitHub Pages 链接
2. 点击底部分享按钮 **⬆️**
3. 选择 **添加到主屏幕**
4. 确认名称后点击 **添加**
5. 桌面上会出现金色粒子图标，点击即可全屏运行！

### Android (Chrome)
1. 用 Chrome 打开链接
2. 浏览器会自动弹出"安装到桌面"提示，点击 **安装**
3. 或点击菜单（三点）→ **添加到主屏幕**

---

## 🖥️ 本地运行（开发调试）

由于浏览器安全限制，**不能直接双击打开 HTML 文件**（摄像头和 Service Worker 需要 HTTPS 或 localhost）。

推荐方式：

```bash
# 方式一：使用 Python（无需安装额外工具）
python3 -m http.server 8080
# 然后浏览器访问 http://localhost:8080

# 方式二：使用 Node.js
npx serve .
# 然后访问提示的地址

# 方式三：VS Code 安装 Live Server 插件，右键 index.html → Open with Live Server
```

---

## 🎮 使用说明

### 触控操作（手机）
| 手势 | 效果 |
|------|------|
| 单指长按 3D 区域 | 粒子聚合还原为原图 |
| 松开手指 | 粒子向空间扩散 |
| 单指左右滑动 | 旋转 3D 粒子球 |
| 双指捏合/张开 | 推进/拉远镜头（观察微观像素） |

### 手势识别（需授权摄像头）
| 手势 | 效果 |
|------|------|
| ✊ 单手握拳 | 粒子聚合 + 移动手腕旋转 |
| 🖐️ 单手张开 | 粒子扩散 |
| 👐 双手距离变化 | 推拉镜头缩放 |

---

## ⚙️ 技术说明

- **Three.js r158** — WebGL 粒子渲染，GLSL 着色器实现平滑过渡
- **MediaPipe Hands** — 实时手势关键点检测
- **PWA (Service Worker)** — 离线缓存，支持安装为原生 App
- **最大百万粒子采样** — 图片超出限制时自动等比缩放至 100 万像素
- **移动端适配** — `touch-action: none` + 断点布局（≤768px 上下分栏）

---

## 🐛 常见问题

**Q：摄像头无法启动？**  
A：需要 HTTPS 或 localhost 环境。GitHub Pages 自带 HTTPS，本地请用上述服务器方式运行。

**Q：图片导入没反应？**  
A：请选择 PNG/JPG/WEBP 格式图片。图片越大生成越慢（最多约 3 秒）。

**Q：手机上粒子卡顿？**  
A：像素比已限制为 2x，如仍卡顿，可导入分辨率较低的图片（500×500 以内最流畅）。

**Q：安装到桌面后打开是空白？**  
A：确认已在 GitHub Settings → Pages 中正确配置，且等待部署完成（约 1 分钟）。
