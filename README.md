# 世界秘密论坛 - Vercel 部署版

为 Vercel 优化的 Next.js 全栈论坛应用。

## 部署步骤

### 1. 创建 GitHub 仓库

在 GitHub 上创建一个新仓库，将代码推送上去：

```bash
cd secret-forum-vercel
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/secret-forum.git
git push -u origin main
```

### 2. 部署到 Vercel

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Add New Project"
3. 导入你的 GitHub 仓库
4. 配置环境变量（见下方）
5. 点击 Deploy

### 3. 配置环境变量

在 Vercel 项目设置中添加：

```
JWT_SECRET=your-secret-key-here
```

### 4. 创建数据库

Vercel 会自动创建 PostgreSQL 数据库。在 Vercel Dashboard 中：

1. 进入项目
2. 点击 "Storage" 标签
3. 创建新的 PostgreSQL 数据库
4. 连接到项目

## 功能特性

- ✅ Next.js 14 App Router
- ✅ Vercel Postgres 数据库
- ✅ JWT 认证
- ✅ 内容审核（敏感词过滤）
- ✅ 暗黑神秘主题
- ✅ 响应式设计

## 本地开发

```bash
# 安装依赖
npm install

# 配置本地数据库（或使用 Vercel Postgres）
# 创建 .env.local 文件：
# POSTGRES_URL=your-database-url
# JWT_SECRET=your-secret

# 运行开发服务器
npm run dev
```

访问 http://localhost:3000

## 技术栈

- Next.js 14
- React 18
- Tailwind CSS
- Vercel Postgres
- Zustand (状态管理)
- Lucide React (图标)
