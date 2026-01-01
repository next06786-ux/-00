<template>
  <div class="nav-header">
    <div class="logo">
      <router-link to="/">🌟 沪少果神应援粉丝会</router-link>
    </div>
    <el-menu mode="horizontal" :ellipsis="false" background-color="transparent" text-color="#fff" active-text-color="#ffd700">
      <el-menu-item index="1"><router-link to="/">首页</router-link></el-menu-item>
      <el-menu-item index="2"><router-link to="/news">资讯</router-link></el-menu-item>
      <el-menu-item index="3"><router-link to="/community">社区</router-link></el-menu-item>
      <el-menu-item index="4"><router-link to="/events">活动</router-link></el-menu-item>
      <el-menu-item index="5"><router-link to="/gallery">图库</router-link></el-menu-item>
      <el-menu-item index="6"><router-link to="/ranking">打榜</router-link></el-menu-item>
    </el-menu>
    <div class="user-actions">
      <template v-if="userStore.isLoggedIn">
        <router-link to="/profile">
          <el-avatar :size="32">{{ userStore.user?.username?.charAt(0) }}</el-avatar>
        </router-link>
        <el-button type="text" @click="logout">退出</el-button>
      </template>
      <template v-else>
        <router-link to="/login"><el-button type="primary" size="small">登录</el-button></router-link>
        <router-link to="/register"><el-button size="small">注册</el-button></router-link>
      </template>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '../stores/user'
const userStore = useUserStore()
const logout = () => {
  userStore.logout()
}
</script>

<style scoped>
.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  height: 70px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2);
}
.logo a {
  color: #fff;
  font-size: 22px;
  font-weight: bold;
  text-decoration: none;
  background: linear-gradient(135deg, #ff6b9d 0%, #ffd700 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(255, 107, 157, 0.3);
}
.el-menu { border: none; flex: 1; justify-content: center; background: transparent !important; }
.el-menu a { color: inherit; text-decoration: none; }
.el-menu-item { 
  color: rgba(255, 255, 255, 0.85) !important; 
  transition: all 0.3s ease;
  border-radius: 8px;
  margin: 0 5px;
}
.el-menu-item:hover { 
  background: rgba(255, 107, 157, 0.25) !important; 
  color: #fff !important;
}
.user-actions { display: flex; align-items: center; gap: 12px; }
.user-actions a { text-decoration: none; }
.user-actions .el-button { 
  background: linear-gradient(135deg, #ff6b9d 0%, #c44569 100%) !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(255, 107, 157, 0.3);
  transition: all 0.3s ease;
}
.user-actions .el-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 107, 157, 0.4);
}
.user-actions :deep(.el-button--text) {
  color: rgba(255, 255, 255, 0.8) !important;
}
.user-actions :deep(.el-avatar) {
  border: 2px solid rgba(255, 107, 157, 0.5);
  box-shadow: 0 0 15px rgba(255, 107, 157, 0.3);
}
</style>
