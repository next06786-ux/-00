<template>
  <div class="profile-page">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card class="profile-card">
          <div class="avatar-section">
            <el-avatar :size="100">{{ userStore.user?.username?.charAt(0) || 'U' }}</el-avatar>
            <el-upload action="/api/upload/avatar" :show-file-list="false" :on-success="handleAvatarSuccess">
              <el-button size="small">更换头像</el-button>
            </el-upload>
          </div>
          <h2>{{ userStore.user?.username || '用户' }}</h2>
          <p class="user-email">{{ userStore.user?.email }}</p>
          <div class="stats">
            <div class="stat-item"><span class="stat-value">{{ stats.posts }}</span><span class="stat-label">发帖</span></div>
            <div class="stat-item"><span class="stat-value">{{ stats.events }}</span><span class="stat-label">活动</span></div>
            <div class="stat-item"><span class="stat-value">{{ stats.contribution }}</span><span class="stat-label">贡献</span></div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="16">
        <el-card>
          <el-tabs v-model="activeTab">
            <el-tab-pane label="个人信息" name="info">
              <el-form :model="profileForm" label-width="80px">
                <el-form-item label="用户名"><el-input v-model="profileForm.username" /></el-form-item>
                <el-form-item label="邮箱"><el-input v-model="profileForm.email" disabled /></el-form-item>
                <el-form-item label="个性签名"><el-input v-model="profileForm.bio" type="textarea" :rows="3" /></el-form-item>
                <el-form-item><el-button type="primary" @click="saveProfile">保存修改</el-button></el-form-item>
              </el-form>
            </el-tab-pane>
            
            <el-tab-pane label="活动记录" name="history">
              <el-timeline>
                <el-timeline-item v-for="item in activityHistory" :key="item.id" :timestamp="item.time" placement="top">
                  <el-card>
                    <h4>{{ item.title }}</h4>
                    <p>{{ item.description }}</p>
                  </el-card>
                </el-timeline-item>
              </el-timeline>
            </el-tab-pane>
            
            <el-tab-pane label="我的收藏" name="favorites">
              <el-empty v-if="!favorites.length" description="暂无收藏" />
              <div v-else class="favorites-list">
                <el-card v-for="item in favorites" :key="item.id" class="favorite-item">
                  <span>{{ item.title }}</span>
                  <el-button type="danger" size="small" @click="removeFavorite(item)">取消收藏</el-button>
                </el-card>
              </div>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '../stores/user'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()
const activeTab = ref('info')
const stats = ref({ posts: 12, events: 5, contribution: 1234 })
const profileForm = reactive({ username: '', email: '', bio: '' })
const activityHistory = ref([])
const favorites = ref([])

onMounted(() => {
  profileForm.username = userStore.user?.username || ''
  profileForm.email = userStore.user?.email || ''
  profileForm.bio = userStore.user?.bio || ''
  
  activityHistory.value = [
    { id: 1, title: '参加了粉丝见面会', description: '上海站见面会', time: '2026-01-01' },
    { id: 2, title: '完成打榜任务', description: '获得100贡献值', time: '2025-12-28' },
    { id: 3, title: '发布了新帖子', description: '演唱会观后感', time: '2025-12-25' }
  ]
})

const saveProfile = () => {
  ElMessage.success('保存成功')
}
const handleAvatarSuccess = () => {
  ElMessage.success('头像更新成功')
}
const removeFavorite = (item) => {
  favorites.value = favorites.value.filter(f => f.id !== item.id)
  ElMessage.success('已取消收藏')
}
</script>

<style scoped>
.profile-page { padding: 20px; min-height: 100vh; }
.profile-page :deep(.el-card) {
  background: rgba(255, 255, 255, 0.08) !important;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15) !important;
  border-radius: 16px !important;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  color: #fff !important;
}
.profile-page :deep(.el-card__body) { color: #fff; }
.profile-card { text-align: center; }
.profile-card h2 { color: #fff; margin: 15px 0 5px; }
.avatar-section { margin-bottom: 20px; }
.avatar-section .el-button { margin-top: 10px; }
.user-email { color: rgba(255, 255, 255, 0.7); margin: 10px 0 20px; }
.stats { display: flex; justify-content: space-around; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.15); }
.stat-item { text-align: center; }
.stat-value { display: block; font-size: 24px; font-weight: bold; color: #ff6b9d; text-shadow: 0 0 10px rgba(255, 107, 157, 0.5); }
.stat-label { color: rgba(255, 255, 255, 0.7); font-size: 12px; }
.favorite-item { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.profile-page :deep(.el-tabs__item) { color: rgba(255, 255, 255, 0.7); }
.profile-page :deep(.el-tabs__item.is-active) { color: #ff6b9d; }
.profile-page :deep(.el-tabs__active-bar) { background: #ff6b9d; }
.profile-page :deep(.el-form-item__label) { color: rgba(255, 255, 255, 0.8); }
.profile-page :deep(.el-input__wrapper) {
  background: rgba(255, 255, 255, 0.1) !important;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: none !important;
}
.profile-page :deep(.el-input__inner) { color: #fff; }
.profile-page :deep(.el-textarea__inner) {
  background: rgba(255, 255, 255, 0.1) !important;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
}
.profile-page :deep(.el-button--primary) {
  background: linear-gradient(135deg, #ff6b9d 0%, #c44569 100%) !important;
  border: none !important;
}
.profile-page :deep(.el-timeline-item__content) { color: #fff; }
.profile-page :deep(.el-timeline-item__timestamp) { color: rgba(255, 255, 255, 0.6); }
.profile-page :deep(.el-timeline-item__tail) { border-left-color: rgba(255, 255, 255, 0.2); }
.profile-page :deep(.el-timeline-item__node) { background: #ff6b9d; }
.profile-page h4 { color: #fff; margin-bottom: 5px; }
.profile-page p { color: rgba(255, 255, 255, 0.7); }
</style>
