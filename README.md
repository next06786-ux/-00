# 沪少果神应援粉丝会

## 项目结构

```
├── frontend/          # Vue 3 前端
│   ├── src/
│   │   ├── views/     # 页面组件
│   │   ├── components/# 公共组件
│   │   ├── stores/    # Pinia状态管理
│   │   ├── api/       # API请求
│   │   └── router/    # 路由配置
│   └── package.json
│
└── backend/           # Spring Boot 后端
    ├── src/main/java/com/fanclub/
    │   ├── controller/  # 控制器
    │   ├── entity/      # 实体类
    │   ├── repository/  # 数据仓库
    │   ├── security/    # JWT安全
    │   └── config/      # 配置类
    └── pom.xml
```

## 启动方式

### 后端 (Spring Boot)
```bash
cd backend
mvn spring-boot:run
```
后端运行在 http://localhost:8080

### 前端 (Vue 3)
```bash
cd frontend
npm install
npm run dev
```
前端运行在 http://localhost:3000

## 功能模块

- 🔐 用户注册/登录
- 📰 资讯浏览
- 💬 粉丝社区
- 🎉 活动管理
- 📸 图库资源
- 🏆 应援打榜
- 👤 个人中心
