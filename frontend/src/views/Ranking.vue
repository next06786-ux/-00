<template>
  <div class="ranking-page">
    <h1>🏆 应援打榜</h1>
    <el-row :gutter="20">
      <el-col :span="16">
        <el-card class="ranking-status">
          <h2>当前排名状态</h2>
          <div class="rank-info">
            <div class="rank-item">
              <span class="rank-label">当前排名</span>
              <span class="rank-value">#{{ rankingData.currentRank }}</span>
            </div>
            <div class="rank-item">
              <span class="rank-label">总票数</span>
              <span class="rank-value">{{ rankingData.totalVotes.toLocaleString() }}</span>
            </div>
            <div class="rank-item">
              <span class="rank-label">距上一名</span>
              <span class="rank-value">{{ rankingData.gapToNext.toLocaleString() }} 票</span>
            </div>
          </div>
          <el-progress :percentage="rankingData.progress" :stroke-width="20" status="exception" />
          <p class="progress-text">距离目标还需 {{ rankingData.targetGap.toLocaleString() }} 票</p>
        </el-card>
        
        <el-card class="tasks-card">
          <h3>打榜任务</h3>
          <div v-for="task in tasks" :key="task.id" class="task-item">
            <div class="task-info">
              <span class="task-name">{{ task.name }}</span>
              <span class="task-reward">+{{ task.reward }} 贡献值</span>
            </div>
            <el-button type="primary" size="small" @click="completeTask(task)" :disabled="task.completed">
              {{ task.completed ? '已完成' : '去完成' }}
            </el-button>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="8">
        <el-card class="leaderboard">
          <h3>贡献排行榜</h3>
          <div v-for="(user, index) in leaderboard" :key="user.id" class="leaderboard-item">
            <span class="rank-badge" :class="'rank-' + (index + 1)">{{ index + 1 }}</span>
            <el-avatar :size="32">{{ user.name.charAt(0) }}</el-avatar>
            <span class="user-name">{{ user.name }}</span>
            <span class="user-score">{{ user.score.toLocaleString() }}</span>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import api from '../api'

const rankingData = ref({ currentRank: 3, totalVotes: 1256789, gapToNext: 45678, progress: 73, targetGap: 123456 })
const tasks = ref([])
const leaderboard = ref([])

onMounted(async () => {
  try {
    const res = await api.get('/ranking')
    rankingData.value = res.data.ranking
    tasks.value = res.data.tasks
    leaderboard.value = res.data.leaderboard
  } catch {
    tasks.value = [
      { id: 1, name: '每日签到', reward: 10, completed: false },
      { id: 2, name: '分享到微博', reward: 20, completed: false },
      { id: 3, name: '观看MV', reward: 15, completed: true },
      { id: 4, name: '评论互动', reward: 25, completed: false }
    ]
    leaderboard.value = [
      { id: 1, name: '超级粉丝', score: 98765 },
      { id: 2, name: '应援达人', score: 87654 },
      { id: 3, name: '铁杆粉', score: 76543 },
      { id: 4, name: '小粉丝', score: 65432 },
      { id: 5, name: '新人粉', score: 54321 }
    ]
  }
})

const completeTask = (task) => {
  task.completed = true
  ElMessage.success(`完成任务: ${task.name}，获得 ${task.reward} 贡献值`)
}
</script>

<style scoped>
.ranking-page { padding: 20px; min-height: 100vh; }
.ranking-page h1 { 
  color: #fff; 
  margin-bottom: 20px; 
  text-shadow: 0 0 20px rgba(255, 107, 157, 0.5);
}
.ranking-page :deep(.el-card) {
  background: rgba(255, 255, 255, 0.08) !important;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15) !important;
  border-radius: 16px !important;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  color: #fff !important;
}
.ranking-page :deep(.el-card__body) { color: #fff; }
.ranking-page h2, .ranking-page h3 { color: #fff; }
.ranking-status { margin-bottom: 20px; }
.rank-info { display: flex; justify-content: space-around; margin: 20px 0; }
.rank-item { text-align: center; }
.rank-label { display: block; color: rgba(255, 255, 255, 0.7); font-size: 14px; }
.rank-value { font-size: 28px; font-weight: bold; color: #ff6b9d; text-shadow: 0 0 10px rgba(255, 107, 157, 0.5); }
.progress-text { text-align: center; margin-top: 10px; color: rgba(255, 255, 255, 0.7); }
.tasks-card h3 { margin-bottom: 15px; }
.task-item { 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  padding: 12px 0; 
  border-bottom: 1px solid rgba(255, 255, 255, 0.1); 
}
.task-name { color: #fff; }
.task-reward { color: #67c23a; margin-left: 10px; text-shadow: 0 0 8px rgba(103, 194, 58, 0.5); }
.leaderboard h3 { margin-bottom: 15px; }
.leaderboard-item { 
  display: flex; 
  align-items: center; 
  gap: 10px; 
  padding: 10px 0; 
  border-bottom: 1px solid rgba(255, 255, 255, 0.1); 
}
.rank-badge { 
  width: 24px; 
  height: 24px; 
  border-radius: 50%; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  font-size: 12px; 
  font-weight: bold; 
  background: rgba(255, 255, 255, 0.2); 
  color: #fff;
}
.rank-1 { background: linear-gradient(135deg, #ffd700, #ffaa00); color: #000; }
.rank-2 { background: linear-gradient(135deg, #c0c0c0, #a0a0a0); color: #000; }
.rank-3 { background: linear-gradient(135deg, #cd7f32, #b8860b); color: #fff; }
.user-name { flex: 1; color: #fff; }
.user-score { color: #ff6b9d; font-weight: bold; }
.ranking-page :deep(.el-progress-bar__outer) { background: rgba(255, 255, 255, 0.1); }
.ranking-page :deep(.el-button--primary) {
  background: linear-gradient(135deg, #ff6b9d 0%, #c44569 100%) !important;
  border: none !important;
}
</style>
