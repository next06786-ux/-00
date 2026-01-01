<template>
  <div class="news-page">
    <h1 class="page-title">📰 最新资讯</h1>
    
    <div class="search-box glass-card">
      <el-input 
        v-model="searchKeyword" 
        placeholder="搜索资讯..." 
        prefix-icon="Search" 
        class="search-input" 
        @input="handleSearch" 
        size="large"
      />
    </div>
    
    <el-row :gutter="24">
      <el-col :span="8" v-for="item in filteredNews" :key="item.id">
        <div class="news-card glass-card">
          <div class="news-cover-wrapper">
            <img :src="item.cover" class="news-cover" />
            <div class="news-overlay"></div>
          </div>
          <div class="news-content">
            <h3>{{ item.title }}</h3>
            <p class="news-date">📅 {{ item.date }}</p>
            <p class="news-summary">{{ item.summary }}</p>
            <el-button type="primary" @click="viewDetail(item)" class="detail-btn">
              查看详情 →
            </el-button>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../api'

const newsList = ref([])
const searchKeyword = ref('')

const filteredNews = computed(() => {
  if (!searchKeyword.value) return newsList.value
  return newsList.value.filter(n => n.title.includes(searchKeyword.value) || n.summary.includes(searchKeyword.value))
})

onMounted(async () => {
  try {
    const res = await api.get('/news')
    newsList.value = res.data
  } catch {
    newsList.value = [
      { id: 1, title: '新专辑《星光》发布', date: '2026-01-01', summary: '期待已久的新专辑终于发布，收录12首全新单曲...', cover: 'https://via.placeholder.com/400x250/1a1a2e/ffffff?text=Album' },
      { id: 2, title: '2026巡演城市公布', date: '2025-12-28', summary: '全国巡演即将开启，覆盖20个城市...', cover: 'https://via.placeholder.com/400x250/16213e/ffffff?text=Tour' },
      { id: 3, title: '粉丝见面会预告', date: '2025-12-25', summary: '新年特别见面会报名开始，限量500名额...', cover: 'https://via.placeholder.com/400x250/0f3460/ffffff?text=Meeting' },
      { id: 4, title: '综艺节目录制花絮', date: '2025-12-20', summary: '最新综艺录制现场独家花絮曝光...', cover: 'https://via.placeholder.com/400x250/1a1a2e/ffffff?text=Show' },
      { id: 5, title: '品牌代言官宣', date: '2025-12-15', summary: '正式成为国际品牌全球代言人...', cover: 'https://via.placeholder.com/400x250/16213e/ffffff?text=Brand' },
      { id: 6, title: '生日会筹备进行中', date: '2025-12-10', summary: '粉丝应援组正在筹备生日庆典活动...', cover: 'https://via.placeholder.com/400x250/0f3460/ffffff?text=Birthday' }
    ]
  }
})

const viewDetail = (item) => {
  console.log('View detail:', item)
}
const handleSearch = () => {}
</script>

<style scoped>
.news-page {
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

.search-box {
  padding: 20px;
  margin-bottom: 30px;
}

.search-input {
  max-width: 400px;
}

.news-card {
  margin-bottom: 24px;
  overflow: hidden;
  cursor: pointer;
}

.news-cover-wrapper {
  position: relative;
  overflow: hidden;
}

.news-cover {
  width: 100%;
  height: 180px;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.news-card:hover .news-cover {
  transform: scale(1.1);
}

.news-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.6) 100%);
}

.news-content {
  padding: 20px;
}

.news-content h3 {
  color: #fff;
  font-size: 18px;
  margin-bottom: 10px;
}

.news-date {
  color: rgba(200, 210, 230, 0.6);
  font-size: 13px;
  margin-bottom: 10px;
}

.news-summary {
  color: rgba(200, 210, 230, 0.8);
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.detail-btn {
  width: 100%;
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
  box-shadow: 
    0 12px 40px rgba(0, 0, 0, 0.4),
    0 0 30px rgba(100, 180, 255, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
  transform: translateY(-5px);
}
</style>
