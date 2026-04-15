<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 致芳芳的爱意 💕

一个浪漫的恋爱计时网站，带有故事线功能。

## 添加图片到故事线

1. 将你的图片放入 `public/images/` 目录
2. 修改 `src/storyData.ts` 文件，为每个故事添加图片路径：

```typescript
{
  date: "2026.04.08",
  title: "星光下的相遇",
  content: "那是一个平凡又不平凡的夜晚...",
  emoji: "🌟",
  image: "/images/story01.jpg",  // 添加这行
},
```

3. 图片支持横版和竖版，会自动适应显示

## 运行项目

**前提条件:** Node.js

```bash
npm install
npm run dev
```

然后访问 http://localhost:5173
