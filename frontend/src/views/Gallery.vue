<template>
  <div class="gallery-page">
    <h1 class="page-title">📸 图库资源</h1>
    
    <div class="filter-bar glass-card">
      <el-radio-group v-model="category" @change="filterByCategory">
        <el-radio-button label="all">全部</el-radio-button>
        <el-radio-button label="photo">📷 照片</el-radio-button>
        <el-radio-button label="video">🎬 视频</el-radio-button>
        <el-radio-button label="wallpaper">🖼️ 壁纸</el-radio-button>
      </el-radio-group>
    </div>
    
    <el-row :gutter="20">
      <el-col :span="6" v-for="item in filteredGallery" :key="item.id">
        <div class="gallery-card glass-card" @click="viewItem(item)">
          <div class="thumb-wrapper">
            <img :src="item.thumbnail" class="gallery-thumb" />
            <div class="thumb-overlay">
              <span class="view-icon">👁️</span>
            </div>
          </div>
          <div class="gallery-info">
            <span class="gallery-type">{{ item.type === 'video' ? '🎬' : '📷' }}</span>
            <span class="gallery-title">{{ item.title }}</span>
          </div>
        </div>
      </el-col>
    </el-row>
    
    <el-dialog v-model="dialogVisible" :title="currentItem?.title" width="70%" class="preview-dialog">
      <img v-if="currentItem?.type !== 'video'" :src="currentItem?.url" class="preview-image" />
      <video v-else :src="currentItem?.url" controls class="preview-video"></video>
      <template #footer>
        <el-button type="primary" @click="downloadItem">⬇️ 下载原图</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import api from '../api'

const category = ref('all')
const gallery = ref([])
const dialogVisible = ref(false)
const currentItem = ref(null)

const filteredGallery = computed(() => {
  if (category.value === 'all') return gallery.value
  return gallery.value.filter(item => item.category === category.value)
})

onMounted(async () => {
  try {
    const res = await api.get('/gallery')
    gallery.value = res.data
  } catch {
    gallery.value = [
      { id: 1, title: '演唱会现场1', type: 'photo', category: 'photo', thumbnail: 'https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Concert', url: 'https://via.placeholder.com/800' },
      { id: 2, title: '演唱会现场2', type: 'photo', category: 'photo', thumbnail: 'https://via.placeholder.com/300x200/16213e/ffffff?text=Stage', url: 'https://via.placeholder.com/800' },
      { id: 3, title: '精选壁纸1', type: 'photo', category: 'wallpaper', thumbnail: 'https://via.placeholder.com/300x200/0f3460/ffffff?text=Wallpaper', url: 'https://via.placeholder.com/800' },
      { id: 4, title: '幕后花絮', type: 'video', category: 'video', thumbnail: 'https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Video', url: '' },
      { id: 5, title: '精选壁纸2', type: 'photo', category: 'wallpaper', thumbnail: 'https://via.placeholder.com/300x200/16213e/ffffff?text=Wallpaper2', url: 'https://via.placeholder.com/800' },
      { id: 6, title: '活动照片', type: 'photo', category: 'photo', thumbnail: 'https://via.placeholder.com/300x200/0f3460/ffffff?text=Event', url: 'https://via.placeholder.com/800' },
      { id: 7, title: '专辑封面', type: 'photo', category: 'photo', thumbnail: 'https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Album', url: 'https://via.placeholder.com/800' },
      { id: 8, title: 'MV截图', type: 'photo', category: 'photo', thumbnail: 'https://via.placeholder.com/300x200/16213e/ffffff?text=MV', url: 'https://via.placeholder.com/800' }
    ]
  }
})

const filterByCategory = () => {}
const viewItem = (item) => {
  currentItem.value = item
  dialogVisible.value = true
}
const downloadItem = () => {
  ElMessage.success('开始下载...')
}
</script>

<style scoped>
.gallery-page {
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

.filter-bar {
  padding: 20px;
  margin-bottom: 30px;
  display: flex;
  justify-content: center;
}

.gallery-card {
  margin-bottom: 20px;
  cursor: pointer;
  overflow: hidden;
}

.thumb-wrapper {
  position: relative;
  overflow: hidden;
}

.gallery-thumb {
  width: 100%;
  height: 160px;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.gallery-card:hover .gallery-thumb {
  transform: scale(1.1);
}

.thumb-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery-card:hover .thumb-overlay {
  opacity: 1;
}

.view-icon {
  font-size: 32px;
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.5));
}

.gallery-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
}

.gallery-type {
  font-size: 18px;
}

.gallery-title {
  color: #fff;
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-image, .preview-video {
  width: 100%;
  max-height: 500px;
  object-fit: contain;
  border-radius: 12px;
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
  transform: translateY(-5px);
}
</style>
