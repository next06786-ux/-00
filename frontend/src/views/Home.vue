<template>
  <div class="home">
    <!-- 果神头像和粉丝贡献排行榜 -->
    <section class="idol-ranking glass-container">
      <div class="hero-glow"></div>
      
      <!-- 顶部中心：果神头像 -->
      <div class="idol-center">
        <div class="idol-avatar-wrapper">
          <div class="idol-avatar-glow"></div>
          <img :src="guoshenAvatar" class="idol-avatar-img" alt="果神" />
          <div class="idol-crown">👑</div>
        </div>
        <h2 class="idol-name">沪少果神</h2>
        <p class="idol-title">✨ 永远的偶像 ✨</p>
      </div>
      
      <!-- 粉丝贡献排行榜 -->
      <div class="fan-ranking-list">
        <h3 class="ranking-title">🏆 粉丝贡献榜</h3>
        <div class="fan-item" v-for="(fan, index) in fanRanking" :key="fan.id">
          <div class="fan-rank-badge" :class="'rank-' + (index + 1)">{{ index + 1 }}</div>
          <img :src="fan.avatar" class="fan-avatar-img" :alt="fan.name" />
          <div class="fan-info">
            <span class="fan-name">{{ fan.name }}</span>
            <el-progress 
              :percentage="fan.contribution" 
              :stroke-width="12"
              :show-text="false"
              class="contribution-bar"
            />
            <span class="contribution-value">{{ fan.score.toLocaleString() }} 贡献值</span>
          </div>
        </div>
      </div>
    </section>

    <section class="hero glass-container">
      <div class="hero-glow"></div>
      <h1 class="page-title">🌟 沪少果神应援粉丝会 🌟</h1>
      <p class="hero-subtitle">欢迎来到官方粉丝社区，一起为偶像应援！</p>
    </section>
    
    <section class="features">
      <el-row :gutter="24">
        <el-col :span="8" v-for="item in features" :key="item.title">
          <div class="feature-card glass-card">
            <div class="feature-icon">{{ item.icon }}</div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <div class="feature-shine"></div>
          </div>
        </el-col>
      </el-row>
    </section>
    
    <section class="latest-news">
      <h2 class="section-title">✨ 最新资讯</h2>
      <el-row :gutter="24">
        <el-col :span="8" v-for="news in latestNews" :key="news.id">
          <div class="news-card glass-card">
            <div class="news-badge">NEW</div>
            <h4>{{ news.title }}</h4>
            <p>{{ news.summary }}</p>
            <el-button type="primary" class="view-btn">查看详情</el-button>
          </div>
        </el-col>
      </el-row>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import guoshenAvatar from '../assets/images/guoshen.png'
import fan1Avatar from '../assets/images/fans/fan1.png'
import fan2Avatar from '../assets/images/fans/fan2.png'
import fan3Avatar from '../assets/images/fans/fan3.png'
import fan4Avatar from '../assets/images/fans/fan4.png'
import fan5Avatar from '../assets/images/fans/fan5.png'
import fan6Avatar from '../assets/images/fans/fan6.png'

const features = ref([
  { icon: '📰', title: '最新资讯', desc: '第一时间获取偶像动态' },
  { icon: '💬', title: '粉丝社区', desc: '与志同道合的粉丝交流' },
  { icon: '🏆', title: '应援打榜', desc: '为偶像贡献你的力量' }
])

const latestNews = ref([
  { id: 1, title: '新专辑发布预告', summary: '期待已久的新专辑即将发布...' },
  { id: 2, title: '演唱会行程公布', summary: '2026年巡演城市名单出炉...' },
  { id: 3, title: '粉丝见面会报名', summary: '限量名额，先到先得...' }
])

// 粉丝贡献排行榜数据
const fanRanking = ref([
  { id: 1, name: 'DreAm1', score: 98765, contribution: 100, avatar: fan1Avatar },
  { id: 2, name: 'Spike', score: 87654, contribution: 89, avatar: fan2Avatar },
  { id: 3, name: 'ethereal.', score: 76543, contribution: 78, avatar: fan3Avatar },
  { id: 4, name: '尘心未染', score: 65432, contribution: 66, avatar: fan4Avatar },
  { id: 5, name: '小吃货韵开', score: 54321, contribution: 55, avatar: fan5Avatar },
  { id: 6, name: '张甲源', score: 43210, contribution: 44, avatar: fan6Avatar }
])
</script>

<style scoped>
.home {
  padding: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

/* 偶像排行榜区域 */
.idol-ranking {
  padding: 50px 40px;
  margin-bottom: 50px;
  position: relative;
  overflow: hidden;
}

/* 果神头像区域 */
.idol-center {
  text-align: center;
  margin-bottom: 40px;
}

.idol-avatar-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 20px;
}

.idol-avatar-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(255, 215, 0, 0.4) 0%, rgba(255, 107, 157, 0.2) 50%, transparent 70%);
  filter: blur(30px);
  animation: pulse-glow 2s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
  50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
}

.idol-avatar-img {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid rgba(255, 215, 0, 0.6);
  box-shadow: 0 0 40px rgba(255, 215, 0, 0.5), 0 0 80px rgba(255, 107, 157, 0.3);
  position: relative;
  z-index: 1;
}

.idol-crown {
  position: absolute;
  top: -30px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 40px;
  filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.8));
  animation: float 3s ease-in-out infinite;
  z-index: 2;
}

@keyframes float {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(-10px); }
}

.idol-name {
  color: #ffd700;
  font-size: 32px;
  margin-bottom: 8px;
  text-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
}

.idol-title {
  color: rgba(255, 255, 255, 0.8);
  font-size: 16px;
}

/* 粉丝排行榜 */
.fan-ranking-list {
  max-width: 700px;
  margin: 0 auto;
}

.ranking-title {
  color: #ff6b9d;
  font-size: 24px;
  margin-bottom: 25px;
  text-align: center;
  text-shadow: 0 0 15px rgba(255, 107, 157, 0.5);
}

.fan-item {
  display: flex;
  align-items: center;
  padding: 15px 20px;
  margin-bottom: 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.fan-item:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(10px);
  border-color: rgba(255, 107, 157, 0.3);
}

.fan-rank-badge {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
  margin-right: 15px;
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.rank-1 { 
  background: linear-gradient(135deg, #ffd700, #ffaa00); 
  color: #000; 
  box-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
}
.rank-2 { 
  background: linear-gradient(135deg, #e8e8e8, #c0c0c0); 
  color: #000; 
  box-shadow: 0 0 10px rgba(192, 192, 192, 0.5);
}
.rank-3 { 
  background: linear-gradient(135deg, #cd7f32, #b8860b); 
  color: #fff; 
  box-shadow: 0 0 10px rgba(205, 127, 50, 0.5);
}

.fan-avatar-img {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 15px;
  border: 2px solid rgba(255, 107, 157, 0.4);
  box-shadow: 0 0 10px rgba(255, 107, 157, 0.3);
}

.fan-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fan-name {
  color: #fff;
  font-size: 16px;
  font-weight: 500;
}

.contribution-bar :deep(.el-progress-bar__outer) {
  background: rgba(255, 255, 255, 0.1) !important;
  border-radius: 10px;
}

.contribution-bar :deep(.el-progress-bar__inner) {
  background: linear-gradient(90deg, #ff6b9d 0%, #ffd700 100%) !important;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(255, 107, 157, 0.5);
}

.contribution-value {
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
}

/* Hero区域 */
.hero {
  text-align: center;
  padding: 80px 40px;
  margin-bottom: 50px;
  position: relative;
  overflow: hidden;
}

.hero-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(255, 107, 157, 0.2) 0%, transparent 70%);
  filter: blur(60px);
  pointer-events: none;
}

.hero h1 {
  font-size: 48px;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
}

.hero-subtitle {
  color: rgba(200, 210, 230, 0.8);
  font-size: 20px;
  position: relative;
  z-index: 1;
}

/* 功能卡片 */
.features {
  margin-bottom: 50px;
}

.feature-card {
  text-align: center;
  padding: 40px 30px;
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

.feature-icon {
  font-size: 56px;
  margin-bottom: 20px;
  filter: drop-shadow(0 0 20px rgba(255, 107, 157, 0.5));
}

.feature-card h3 {
  color: #fff;
  margin-bottom: 12px;
  font-size: 20px;
}

.feature-card p {
  color: rgba(200, 210, 230, 0.7);
  font-size: 14px;
}

.feature-shine {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    45deg,
    transparent 40%,
    rgba(255, 255, 255, 0.1) 50%,
    transparent 60%
  );
  transform: rotate(45deg) translateX(-100%);
  transition: transform 0.6s ease;
}

.feature-card:hover .feature-shine {
  transform: rotate(45deg) translateX(100%);
}

/* 资讯区域 */
.latest-news {
  margin-bottom: 30px;
}

.section-title {
  color: #ff6b9d;
  margin-bottom: 30px;
  font-size: 28px;
  text-shadow: 0 0 20px rgba(255, 107, 157, 0.5);
}

.news-card {
  padding: 30px;
  position: relative;
  overflow: hidden;
}

.news-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  background: linear-gradient(135deg, #ff6b9d 0%, #c44569 100%);
  color: #fff;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  box-shadow: 0 0 15px rgba(255, 107, 157, 0.5);
}

.news-card h4 {
  color: #fff;
  margin-bottom: 12px;
  font-size: 18px;
}

.news-card p {
  color: rgba(200, 210, 230, 0.7);
  margin-bottom: 20px;
  font-size: 14px;
  line-height: 1.6;
}

.view-btn {
  width: 100%;
}

/* 毛玻璃卡片 */
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.glass-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(100, 180, 255, 0.3);
  box-shadow: 
    0 12px 40px rgba(0, 0, 0, 0.4),
    0 0 30px rgba(100, 180, 255, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
  transform: translateY(-5px);
}

/* 毛玻璃容器 */
.glass-container {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
</style>
