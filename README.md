# 陈智宇 · 个人博客

一个具有大厂设计感的个人博客系统，支持日记发布、日历视图、图片展示、暗色模式。

## 文件结构

```
portfolio/
├── index.html       # 主页面（SPA 多页路由）
├── README.md        # 本文件
├── avatar.jpg       ← 把你的头像放这里（建议正方形，200x200以上）
├── css/
│   └── style.css    # 完整设计系统
└── js/
    ├── data.js      # 个人信息配置（头像/简介/社交等）
    └── main.js      # 应用逻辑（日记/日历/路由等）
```

## 如何使用

### 1. 放头像
把你的头像图片复制到 `portfolio` 文件夹，命名为 `avatar.jpg`（或 png/webp），然后在 `js/data.js` 中修改 `avatar` 字段。

### 2. 更新个人信息
打开 `js/data.js`，修改里面的名字、简介、社交链接等。

### 3. 本地预览
直接用浏览器打开 `index.html` 即可，不需要安装任何东西。

---

## 部署到 GitHub Pages（让所有人都能访问）

### 第一步：创建 GitHub 账号（如果还没有）

打开 https://github.com/signup 注册，用你的 QQ 邮箱就行。

### 第二步：创建仓库

1. 登录 GitHub，点右上角 `+` → **New repository**
2. **Repository name** 填：`blog`（或 `personal-blog` 都行）
3. **Description** 随意
4. 选 **Public**（一定要公开，别人才能访问）
5. 其他默认，点 **Create repository**

### 第三步：上传文件

进去后你会看到一个空仓库，点 **uploading an existing file**：

1. 打开文件夹 `C:\Users\hp\Documents\Codex\2026-06-18\new-chat\outputs\portfolio\`
2. 把里面的 **所有文件和文件夹** 拖进网页
   - 注意 `css/` 和 `js/` 也是文件夹，要整个拖进去
3. 拖完后往下拉，点 **Commit changes**

### 第四步：开启 GitHub Pages

1. 进入你的仓库 → 点顶栏的 **Settings**
2. 左边菜单往下找 → 点 **Pages**
3. **Branch** 选 `main`，文件夹选 `/(root)`，点 **Save**
4. 等 1-2 分钟
5. 刷新页面，顶部会出现一行绿色提示：
   ```
   Your site is live at https://你的用户名.github.io/blog/
   ```

### 第五步：访问你的博客

打开上面的链接就能看到了！把这个链接发给你朋友、同学、或者放在简历上都可以。

---

## 后续更新内容

### 写日记
打开网站 → 点「日记」页面 → 点「写日记」按钮 → 填好内容发布

所有日记自动保存在浏览器里，下次打开还在。

### 修改个人资料
打开 `js/data.js`，用记事本就能改。

### 更新到 GitHub
如果本地改了内容想同步到 GitHub：

1. 打开 GitHub 仓库
2. 点 **Add file** → **Upload files**
3. 重新把 `portfolio` 文件夹里的所有文件拖进去
4. **Commit changes**

等 1 分钟刷新网页就能看到更新。

---

## 常见问题

**Q: 头像怎么弄？**
把照片放进文件夹，文件名改成 `avatar.jpg` 即可。

**Q: 日记存在哪里？**
存在你浏览器的本地存储中，只有你能看到。换电脑或清缓存会丢失。

**Q: 想换颜色主题？**
打开 `css/style.css`，修改开头的 `--accent` 等变量。

**Q: 手机上看效果怎么样？**
完全适配手机，有响应式设计。
