<template>
  <div class="page-container shell">
    <div class="public-header">
      <h1>公共服务大厅</h1>
      <p>汇聚职场资讯，连接招聘盛会，提供灵活兼职</p>
    </div>

    <div class="tabs-container">
      <div class="custom-tabs">
        <a :class="{ active: activeTab === 'guide' }" @click="activeTab = 'guide'">就业指南</a>
        <a :class="{ active: activeTab === 'fair' }" @click="activeTab = 'fair'">招聘会</a>
        <a :class="{ active: activeTab === 'parttime' }" @click="activeTab = 'parttime'">兼职天地</a>
      </div>
    </div>

    <div class="tab-content">
      <!-- 就业指南 -->
      <section v-if="activeTab === 'guide'">
        <div v-if="loading" class="loading-state">加载中...</div>
        <div v-else-if="guides.length === 0" class="empty-state">
          <p>暂无就业指南</p>
        </div>
        <div v-else class="grid-cards">
          <article class="article-card" v-for="guide in guides" :key="guide.id">
            <div class="article-tag">{{ guide.category || '未分类' }}</div>
            <h3>{{ guide.title || '无标题' }}</h3>
            <p class="summary">{{ getSummary(guide.content) || '暂无内容' }}</p>
            <div class="meta">
              <span>{{ formatDate(guide.createdAt) }}</span>
              <span class="read-more" @click="viewGuideDetail(guide)">阅读全文 &rarr;</span>
            </div>
          </article>
        </div>
      </section>

      <!-- 招聘会 -->
      <section v-if="activeTab === 'fair'">
        <div class="fair-list">
          <div class="fair-card" v-for="fair in fairs" :key="fair.id || fair">
            <div class="date-box">
              <span class="month">{{ formatMonth(fair.eventDate) }}</span>
              <span class="day">{{ formatDay(fair.eventDate) }}</span>
            </div>
            <div class="fair-info">
              <h3>{{ fair.title || '天津市大型综合人才招聘会' }}</h3>
              <p class="location">{{ fair.location || '天津市人力资源发展促进中心' }}</p>
              <div class="tags">
                <span class="tag">国有企业</span>
                <span class="tag">上市公司</span>
                <span class="tag">现场面试</span>
              </div>
            </div>
            <button class="btn-primary" @click="viewFairDetail(fair)">查看详情</button>
          </div>
        </div>
      </section>

      <!-- 兼职天地 -->
      <section v-if="activeTab === 'parttime'">
        <div class="parttime-grid">
          <div class="parttime-card" v-for="post in partTime" :key="post.id || post">
            <div class="pt-header">
              <h4>{{ post.title || '周末英语助教' }}</h4>
              <span class="salary">{{ post.pay || '150元/天' }}</span>
            </div>
            <p class="pt-desc">{{ post.description || post.desc || '负责协助外教进行课堂教学，维护课堂秩序...' }}</p>
            <div class="pt-footer">
              <span class="pt-loc">{{ post.location || '南开区' }}</span>
              <a
                v-if="post.contactPhone"
                class="btn-outline btn-sm"
                :href="`tel:${post.contactPhone}`"
              >
                电话：{{ post.contactPhone }}
              </a>
              <span v-else class="btn-outline btn-sm">电话：暂无</span>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- 就业指南详情弹窗 -->
    <div v-if="showGuideDetail" class="modal-overlay" @click="closeGuideDetail">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>{{ selectedGuide?.title || '就业指南' }}</h2>
          <button class="modal-close" @click="closeGuideDetail">×</button>
        </div>
        <div class="modal-body">
          <div v-if="loadingDetail" class="loading-state">加载中...</div>
          <div v-else-if="guideDetail">
            <div class="guide-meta">
              <span class="guide-category">{{ guideDetail.category || '职场攻略' }}</span>
              <span class="guide-date">{{ formatDate(guideDetail.createdAt) }}</span>
            </div>
            <div class="guide-content" v-html="formatContent(guideDetail.content)"></div>
          </div>
          <div v-else class="error-state">加载失败，请重试</div>
        </div>
      </div>
    </div>

    <!-- 招聘会详情弹窗 -->
    <div v-if="showFairDetail" class="modal-overlay" @click="closeFairDetail">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>{{ selectedFair?.title || '招聘会详情' }}</h2>
          <button class="modal-close" @click="closeFairDetail">×</button>
        </div>
        <div class="modal-body">
          <div v-if="loadingFairDetail" class="loading-state">加载中...</div>
          <div v-else-if="fairDetail">
            <div class="guide-meta">
              <span class="guide-category">{{ fairDetail.organizer || '主办方' }}</span>
              <span class="guide-date">{{ formatDate(fairDetail.eventDate) }}</span>
            </div>
            <p><strong>地点：</strong>{{ fairDetail.location || '暂无' }}</p>
            <p><strong>主办方：</strong>{{ fairDetail.organizer || '暂无' }}</p>
            <p class="guide-content">{{ fairDetail.description || '暂无描述' }}</p>
          </div>
          <div v-else class="error-state">加载失败，请重试</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { api } from '../components/api';

const activeTab = ref('guide');
const guides = ref([]); // 初始化为空数组
const fairs = ref([]);
const partTime = ref([]);
const showGuideDetail = ref(false);
const selectedGuide = ref(null);
const guideDetail = ref(null);
const loadingDetail = ref(false);
const showFairDetail = ref(false);
const selectedFair = ref(null);
const fairDetail = ref(null);
const loadingFairDetail = ref(false);
const loading = ref(true);

async function loadData() {
  loading.value = true;
  try {
    // 加载就业指南数据
    const guidesData = await api('/api/public/career-guides');
    console.log('加载的就业指南数据:', guidesData);
    if (guidesData && Array.isArray(guidesData)) {
      guides.value = guidesData;
      console.log('已设置就业指南数据，数量:', guidesData.length);
    } else {
      console.warn('就业指南数据格式不正确:', guidesData);
    }
    
    // 加载招聘会数据
    const fairsData = await api('/api/public/job-fairs');
    if (fairsData && Array.isArray(fairsData)) {
      fairs.value = fairsData;
    }

    // 加载兼职数据
    const ptData = await api('/api/public/part-time');
    if (ptData && Array.isArray(ptData)) {
      partTime.value = ptData;
    }
  } catch (e) {
    console.error('加载数据失败:', e);
    // 数据加载失败时保持空数组，不显示模拟数据
  } finally {
    loading.value = false;
  }
}

// 查看就业指南详情
async function viewGuideDetail(guide) {
  if (!guide || !guide.id) {
    alert('无法获取指南信息');
    return;
  }
  
  selectedGuide.value = guide;
  showGuideDetail.value = true;
  loadingDetail.value = true;
  guideDetail.value = null;

  try {
    const detail = await api(`/api/public/career-guides/${guide.id}`, {
      method: 'GET'
    });
    guideDetail.value = detail;
  } catch (error) {
    console.error('加载指南详情失败:', error);
    alert('加载详情失败: ' + (error.message || '未知错误'));
  } finally {
    loadingDetail.value = false;
  }
}

// 查看招聘会详情
async function viewFairDetail(fair) {
  if (!fair || !fair.id) {
    alert('无法获取招聘会信息');
    return;
  }
  selectedFair.value = fair;
  showFairDetail.value = true;
  loadingFairDetail.value = true;
  fairDetail.value = null;

  try {
    const detail = await api(`/api/public/job-fairs/${fair.id}`, {
      method: 'GET'
    });
    fairDetail.value = detail;
  } catch (error) {
    console.error('加载招聘会详情失败:', error);
    alert('加载详情失败: ' + (error.message || '未知错误'));
  } finally {
    loadingFairDetail.value = false;
  }
}

// 关闭详情弹窗
function closeGuideDetail() {
  showGuideDetail.value = false;
  selectedGuide.value = null;
  guideDetail.value = null;
}

function closeFairDetail() {
  showFairDetail.value = false;
  selectedFair.value = null;
  fairDetail.value = null;
}

// 格式化日期
function formatDate(dateString) {
  if (!dateString) return '未知日期';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  } catch (e) {
    return dateString;
  }
}

function formatMonth(dateString) {
  if (!dateString) return '--月';
  try {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return '--月';
    return `${date.getMonth() + 1}月`;
  } catch (e) {
    return '--月';
  }
}

function formatDay(dateString) {
  if (!dateString) return '--';
  try {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return '--';
    return String(date.getDate()).padStart(2, '0');
  } catch (e) {
    return '--';
  }
}

// 获取摘要（取前100个字符）
function getSummary(content) {
  if (!content) return null;
  if (content.length <= 100) return content;
  return content.substring(0, 100) + '...';
}

// 格式化内容（将换行转换为HTML）
function formatContent(content) {
  if (!content) return '暂无内容';
  // 将换行符转换为<br>
  return content.replace(/\n/g, '<br>');
}

onMounted(() => {
  loadData();
});
</script>

<style scoped>
.page-container {
  padding-top: 20px;
  padding-bottom: 60px;
}

.public-header {
  text-align: center;
  padding: 40px 0;
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  margin-bottom: 20px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.public-header h1 { 
  margin: 0 0 10px; 
  background: linear-gradient(135deg, #60a5fa 0%, #00C4CC 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 28px;
}
.public-header p { color: rgba(180, 210, 255, 0.7); }

.tabs-container {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
}

.custom-tabs {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 6px;
  border-radius: 50px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  display: inline-flex;
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.custom-tabs a {
  padding: 10px 32px;
  border-radius: 40px;
  cursor: pointer;
  font-weight: 500;
  color: rgba(180, 210, 255, 0.7);
  transition: all 0.3s;
}

.custom-tabs a:hover {
  color: rgba(220, 230, 255, 0.95);
}

.custom-tabs a.active {
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  color: #fff;
  box-shadow: 0 4px 15px rgba(0, 125, 255, 0.4);
}

.grid-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.article-card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
  border: 1px solid rgba(100, 180, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.article-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(100, 180, 255, 0.08), transparent);
  transition: left 0.6s ease;
}

.article-card:hover::before {
  left: 150%;
}

.article-card:hover { 
  transform: translateY(-4px); 
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.4), 0 0 40px rgba(100, 180, 255, 0.15);
  border-color: rgba(100, 180, 255, 0.25);
}

.article-tag {
  display: inline-block;
  background: rgba(100, 150, 255, 0.2);
  color: #60a5fa;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 4px;
  margin-bottom: 12px;
}

.article-card h3 { 
  margin: 0 0 10px; 
  font-size: 18px; 
  line-height: 1.4; 
  color: rgba(220, 230, 255, 0.95);
}
.summary { 
  color: rgba(180, 210, 255, 0.6); 
  font-size: 14px; 
  line-height: 1.6; 
  height: 44px; 
  overflow: hidden; 
}
.meta { 
  display: flex; 
  justify-content: space-between; 
  font-size: 12px; 
  color: rgba(180, 210, 255, 0.5); 
  margin-top: 16px; 
}
.read-more { 
  color: #60a5fa; 
  cursor: pointer; 
  transition: color 0.2s;
}
.read-more:hover {
  color: #93c5fd;
}

.fair-list { display: flex; flex-direction: column; gap: 16px; max-width: 800px; margin: 0 auto; }

.fair-card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  gap: 20px;
  border: 1px solid rgba(100, 180, 255, 0.1);
  transition: all 0.3s ease;
}

.fair-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.4), 0 0 40px rgba(100, 180, 255, 0.15);
  border-color: rgba(100, 180, 255, 0.25);
}

.date-box {
  background: rgba(100, 150, 255, 0.15);
  padding: 10px 16px;
  border-radius: 8px;
  text-align: center;
  color: rgba(220, 230, 255, 0.95);
}

.date-box .month { display: block; font-size: 12px; color: rgba(180, 210, 255, 0.6); }
.date-box .day { display: block; font-size: 24px; font-weight: bold; color: #60a5fa; }

.fair-info { flex: 1; }
.fair-info h3 { margin: 0 0 8px; color: rgba(220, 230, 255, 0.95); }
.location { color: rgba(180, 210, 255, 0.6); font-size: 14px; margin: 0 0 8px; }
.tags { display: flex; gap: 8px; }
.tag { 
  font-size: 12px; 
  background: rgba(100, 150, 255, 0.15); 
  padding: 2px 8px; 
  border-radius: 4px; 
  color: rgba(180, 210, 255, 0.8); 
}

.btn-primary {
  padding: 10px 24px;
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.btn-primary::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.4s ease;
}

.btn-primary:hover::before {
  left: 100%;
}

.btn-primary:hover {
  box-shadow: 0 4px 20px rgba(0, 125, 255, 0.5);
  transform: translateY(-2px);
}

.parttime-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.parttime-card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 20px;
  border-radius: 12px;
  border: 1px solid rgba(100, 180, 255, 0.1);
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
}

.parttime-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.4), 0 0 40px rgba(100, 180, 255, 0.15);
  border-color: rgba(100, 180, 255, 0.25);
}

.pt-header { display: flex; justify-content: space-between; margin-bottom: 10px; }
.pt-header h4 { margin: 0; font-size: 16px; color: rgba(220, 230, 255, 0.95); }
.salary { color: #f59e0b; font-weight: bold; }
.pt-desc { font-size: 13px; color: rgba(180, 210, 255, 0.6); flex: 1; margin-bottom: 16px; }
.pt-footer { display: flex; justify-content: space-between; align-items: center; }
.pt-loc { font-size: 12px; color: rgba(180, 210, 255, 0.5); }

.btn-outline {
  padding: 6px 12px;
  background: transparent;
  border: 1px solid rgba(100, 180, 255, 0.3);
  color: #60a5fa;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
  text-decoration: none;
}

.btn-outline:hover {
  background: rgba(100, 150, 255, 0.15);
  border-color: rgba(100, 180, 255, 0.5);
}

.btn-sm {
  padding: 4px 10px;
  font-size: 12px;
}

/* 详情弹窗 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.modal-content {
  background: rgba(15, 20, 35, 0.95);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border-radius: 16px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5), 0 0 60px rgba(100, 180, 255, 0.1);
  border: 1px solid rgba(100, 180, 255, 0.15);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
}

.modal-header h2 {
  margin: 0;
  font-size: 20px;
  color: rgba(220, 230, 255, 0.95);
}

.modal-close {
  background: rgba(100, 150, 255, 0.1);
  border: none;
  font-size: 28px;
  color: rgba(180, 210, 255, 0.7);
  cursor: pointer;
  line-height: 1;
  padding: 0;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  transition: all 0.2s;
}

.modal-close:hover {
  background: rgba(100, 150, 255, 0.2);
  color: rgba(220, 230, 255, 0.95);
}

.modal-body {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
}

.guide-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
}

.guide-category {
  display: inline-block;
  background: rgba(100, 150, 255, 0.2);
  color: #60a5fa;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 4px;
}

.guide-date {
  font-size: 14px;
  color: rgba(180, 210, 255, 0.5);
}

.guide-content {
  font-size: 15px;
  line-height: 1.8;
  color: rgba(200, 220, 255, 0.85);
  white-space: pre-wrap;
  word-wrap: break-word;
}

.loading-state,
.error-state,
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: rgba(180, 210, 255, 0.6);
  font-size: 16px;
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(100, 180, 255, 0.1);
}
</style>
