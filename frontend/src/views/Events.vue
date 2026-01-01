<template>
  <div class="events-page">
    <h1 class="page-title">🎉 粉丝活动</h1>
    
    <div class="tabs-wrapper glass-card">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="🔥 进行中" name="ongoing">
          <el-row :gutter="24">
            <el-col :span="12" v-for="event in ongoingEvents" :key="event.id">
              <div class="event-card glass-card">
                <div class="event-status ongoing">进行中</div>
                <h3>{{ event.title }}</h3>
                <p class="event-time">📅 {{ event.date }}</p>
                <p class="event-location">📍 {{ event.location }}</p>
                <p class="event-desc">{{ event.description }}</p>
                <div class="event-footer">
                  <div class="participants">
                    <span class="count">{{ event.participants }}/{{ event.maxParticipants }}</span>
                    <span class="label">已报名</span>
                  </div>
                  <el-button 
                    type="primary" 
                    @click="joinEvent(event)" 
                    :disabled="event.participants >= event.maxParticipants"
                  >
                    {{ event.participants >= event.maxParticipants ? '已满员' : '立即报名' }}
                  </el-button>
                </div>
                <div class="progress-bar">
                  <div class="progress-fill" :style="{ width: (event.participants / event.maxParticipants * 100) + '%' }"></div>
                </div>
              </div>
            </el-col>
          </el-row>
        </el-tab-pane>
        
        <el-tab-pane label="⏰ 即将开始" name="upcoming">
          <el-row :gutter="24">
            <el-col :span="12" v-for="event in upcomingEvents" :key="event.id">
              <div class="event-card glass-card">
                <div class="event-status upcoming">即将开始</div>
                <h3>{{ event.title }}</h3>
                <p class="event-time">📅 {{ event.date }}</p>
                <p class="event-location">📍 {{ event.location }}</p>
                <p class="event-desc">{{ event.description }}</p>
                <div class="event-footer">
                  <div class="participants">
                    <span class="count">{{ event.participants }}/{{ event.maxParticipants }}</span>
                    <span class="label">已报名</span>
                  </div>
                  <el-button type="primary" @click="joinEvent(event)">立即报名</el-button>
                </div>
              </div>
            </el-col>
          </el-row>
        </el-tab-pane>
        
        <el-tab-pane label="✅ 已结束" name="past">
          <el-row :gutter="24">
            <el-col :span="12" v-for="event in pastEvents" :key="event.id">
              <div class="event-card glass-card past">
                <div class="event-status past">已结束</div>
                <h3>{{ event.title }}</h3>
                <p class="event-time">📅 {{ event.date }}</p>
                <p class="event-desc">{{ event.description }}</p>
              </div>
            </el-col>
          </el-row>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import api from '../api'

const activeTab = ref('ongoing')
const ongoingEvents = ref([])
const upcomingEvents = ref([])
const pastEvents = ref([])

onMounted(async () => {
  try {
    const res = await api.get('/events')
    ongoingEvents.value = res.data.ongoing
    upcomingEvents.value = res.data.upcoming
    pastEvents.value = res.data.past
  } catch {
    ongoingEvents.value = [
      { id: 1, title: '线上应援打榜活动', date: '2026-01-01 ~ 01-15', location: '线上', description: '新年打榜冲刺活动，为偶像冲击榜单前三！', participants: 156, maxParticipants: 200 }
    ]
    upcomingEvents.value = [
      { id: 2, title: '粉丝见面会', date: '2026-01-20', location: '上海', description: '新年特别见面会，近距离接触偶像', participants: 89, maxParticipants: 100 },
      { id: 3, title: '生日应援活动', date: '2026-02-14', location: '全国', description: '偶像生日应援计划，一起送上祝福', participants: 234, maxParticipants: 500 }
    ]
    pastEvents.value = [
      { id: 4, title: '2025跨年演唱会应援', date: '2025-12-31', location: '北京', description: '跨年演唱会现场应援，完美收官' }
    ]
  }
})

const joinEvent = (event) => {
  ElMessage.success(`已报名: ${event.title}`)
  event.participants++
}
</script>

<style scoped>
.events-page {
  padding: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.page-title {
  font-size: 36px;
  margin-bottom: 30px;
  background: linear-gradient(135deg, #ff6b9d 0%, #ffd700 50%, #ff6b9d 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: titleShine 3s ease-in-out infinite;
}

@keyframes titleShine {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.tabs-wrapper {
  padding: 25px;
}

.event-card {
  padding: 25px;
  margin-bottom: 24px;
  position: relative;
  overflow: hidden;
}

.event-card.past {
  opacity: 0.7;
}

.event-status {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  color: #fff;
}

.event-status.ongoing {
  background: linear-gradient(135deg, #67c23a 0%, #4caf50 100%);
  box-shadow: 0 0 15px rgba(103, 194, 58, 0.5);
}

.event-status.upcoming {
  background: linear-gradient(135deg, #409eff 0%, #2196f3 100%);
  box-shadow: 0 0 15px rgba(64, 158, 255, 0.5);
}

.event-status.past {
  background: rgba(144, 147, 153, 0.8);
}

.event-card h3 {
  color: #fff;
  font-size: 20px;
  margin-bottom: 15px;
  padding-right: 80px;
}

.event-time, .event-location {
  color: rgba(200, 210, 230, 0.7);
  font-size: 14px;
  margin-bottom: 8px;
}

.event-desc {
  color: rgba(200, 210, 230, 0.85);
  font-size: 15px;
  line-height: 1.6;
  margin-bottom: 20px;
}

.event-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.participants {
  display: flex;
  flex-direction: column;
}

.participants .count {
  color: #ff6b9d;
  font-size: 20px;
  font-weight: bold;
}

.participants .label {
  color: rgba(200, 210, 230, 0.6);
  font-size: 13px;
}

.progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.1);
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #ff6b9d 0%, #ffd700 100%);
  transition: width 0.3s ease;
}

/* 毛玻璃卡片 */
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.glass-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(100, 180, 255, 0.3);
  transform: translateY(-3px);
}
</style>
