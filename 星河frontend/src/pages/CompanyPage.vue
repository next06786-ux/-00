<template>
  <div class="page-container shell">
    <!-- 搜索栏 -->
    <div class="search-section">
      <div class="search-box">
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="搜索公司" 
          @keyup.enter="handleSearch"
        />
        <button class="btn-primary" @click="handleSearch">搜索</button>
      </div>
    </div>

    <!-- 筛选条件 -->
    <div class="filter-section">
      <div class="filter-row">
        <span class="filter-label">公司地点：</span>
        <div class="filter-options">
          <a :class="{ active: !filters.location }" @click="setFilter('location', '')">全国</a>
          <a :class="{ active: filters.location === '北京' }" @click="setFilter('location', '北京')">北京</a>
          <a :class="{ active: filters.location === '上海' }" @click="setFilter('location', '上海')">上海</a>
          <a :class="{ active: filters.location === '广州' }" @click="setFilter('location', '广州')">广州</a>
          <a :class="{ active: filters.location === '深圳' }" @click="setFilter('location', '深圳')">深圳</a>
          <a :class="{ active: filters.location === '杭州' }" @click="setFilter('location', '杭州')">杭州</a>
          <a :class="{ active: filters.location === '天津' }" @click="setFilter('location', '天津')">天津</a>
          <a :class="{ active: filters.location === '西安' }" @click="setFilter('location', '西安')">西安</a>
          <a :class="{ active: filters.location === '苏州' }" @click="setFilter('location', '苏州')">苏州</a>
          <a :class="{ active: filters.location === '武汉' }" @click="setFilter('location', '武汉')">武汉</a>
          <a :class="{ active: filters.location === '厦门' }" @click="setFilter('location', '厦门')">厦门</a>
          <a :class="{ active: filters.location === '长沙' }" @click="setFilter('location', '长沙')">长沙</a>
          <a :class="{ active: filters.location === '成都' }" @click="setFilter('location', '成都')">成都</a>
          <a :class="{ active: filters.location === '郑州' }" @click="setFilter('location', '郑州')">郑州</a>
          <a :class="{ active: filters.location === '重庆' }" @click="setFilter('location', '重庆')">重庆</a>
        </div>
      </div>
      <div class="filter-row">
        <span class="filter-label">行业类型：</span>
        <div class="filter-options">
          <a :class="{ active: !filters.industry }" @click="setFilter('industry', '')">不限</a>
          <a :class="{ active: filters.industry === '互联网' }" @click="setFilter('industry', '互联网')">互联网</a>
          <a :class="{ active: filters.industry === '计算机软件' }" @click="setFilter('industry', '计算机软件')">计算机软件</a>
          <a :class="{ active: filters.industry === '电子/半导体' }" @click="setFilter('industry', '电子/半导体')">电子/半导体</a>
          <a :class="{ active: filters.industry === '金融' }" @click="setFilter('industry', '金融')">金融</a>
          <a :class="{ active: filters.industry === '教育培训' }" @click="setFilter('industry', '教育培训')">教育培训</a>
          <a :class="{ active: filters.industry === '医疗健康' }" @click="setFilter('industry', '医疗健康')">医疗健康</a>
        </div>
      </div>
      <div class="filter-row">
        <span class="filter-label">融资阶段：</span>
        <div class="filter-options">
          <a :class="{ active: !filters.financing }" @click="setFilter('financing', '')">不限</a>
          <a :class="{ active: filters.financing === '未融资' }" @click="setFilter('financing', '未融资')">未融资</a>
          <a :class="{ active: filters.financing === '天使轮' }" @click="setFilter('financing', '天使轮')">天使轮</a>
          <a :class="{ active: filters.financing === 'A轮' }" @click="setFilter('financing', 'A轮')">A轮</a>
          <a :class="{ active: filters.financing === 'B轮' }" @click="setFilter('financing', 'B轮')">B轮</a>
          <a :class="{ active: filters.financing === 'C轮' }" @click="setFilter('financing', 'C轮')">C轮</a>
          <a :class="{ active: filters.financing === 'D轮及以上' }" @click="setFilter('financing', 'D轮及以上')">D轮及以上</a>
          <a :class="{ active: filters.financing === '已上市' }" @click="setFilter('financing', '已上市')">已上市</a>
          <a :class="{ active: filters.financing === '不需要融资' }" @click="setFilter('financing', '不需要融资')">不需要融资</a>
        </div>
      </div>
      <div class="filter-row">
        <span class="filter-label">公司规模：</span>
        <div class="filter-options">
          <a :class="{ active: !filters.scale }" @click="setFilter('scale', '')">不限</a>
          <a :class="{ active: filters.scale === '0-20人' }" @click="setFilter('scale', '0-20人')">0-20人</a>
          <a :class="{ active: filters.scale === '20-99人' }" @click="setFilter('scale', '20-99人')">20-99人</a>
          <a :class="{ active: filters.scale === '100-499人' }" @click="setFilter('scale', '100-499人')">100-499人</a>
          <a :class="{ active: filters.scale === '500-999人' }" @click="setFilter('scale', '500-999人')">500-999人</a>
          <a :class="{ active: filters.scale === '1000-9999人' }" @click="setFilter('scale', '1000-9999人')">1000-9999人</a>
          <a :class="{ active: filters.scale === '10000人以上' }" @click="setFilter('scale', '10000人以上')">10000人以上</a>
        </div>
      </div>
    </div>

    <!-- 公司列表 -->
    <div class="company-list">
      <div v-if="loading" class="loading-state">加载中...</div>
      <div v-else-if="filteredCompanies.length === 0" class="empty-state">
        <p>没有找到相关公司</p>
      </div>
      <div v-else class="company-grid">
        <div v-for="company in filteredCompanies" :key="company.id" class="company-card">
          <div class="company-top">
            <div class="company-logo">
              <img :src="company.logo || '/default-logo.png'" :alt="company.name">
            </div>
            <div class="company-info">
              <h3 class="company-name">{{ company.name }}</h3>
              <div class="company-tags">
                <span v-if="company.financing">{{ company.financing }}</span>
                <span v-if="company.scale">{{ company.scale }}</span>
                <span v-if="company.industry">{{ company.industry }}</span>
              </div>
            </div>
          </div>
          <div class="company-bottom">
            <div class="job-count">
              <span class="count">{{ company.jobCount }}</span>个热招职位
            </div>
            <button class="btn-outline btn-sm">关注</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from '../components/api';

const searchQuery = ref('');
const filters = ref({
  location: '',
  industry: '',
  financing: '',
  scale: ''
});
const loading = ref(false);

// 公司数据
const companies = ref([]);

// 模拟数据（作为后备）
const mockCompanies = [
  {
    id: 1,
    name: '阿里巴巴',
    logo: '',
    industry: '互联网',
    financing: '已上市',
    scale: '10000人以上',
    location: '杭州',
    jobCount: 1250
  },
  {
    id: 2,
    name: '腾讯',
    logo: '',
    industry: '互联网',
    financing: '已上市',
    scale: '10000人以上',
    location: '深圳',
    jobCount: 980
  },
  {
    id: 3,
    name: '字节跳动',
    logo: '',
    industry: '互联网',
    financing: 'D轮及以上',
    scale: '10000人以上',
    location: '北京',
    jobCount: 2100
  }
];

const filteredCompanies = computed(() => {
  return companies.value.filter(company => {
    // 关键词搜索
    if (searchQuery.value && !company.name.includes(searchQuery.value)) {
      return false;
    }
    // 筛选
    if (filters.value.location && company.location !== filters.value.location) return false;
    if (filters.value.industry && company.industry !== filters.value.industry) return false;
    if (filters.value.financing && company.financing !== filters.value.financing) return false;
    if (filters.value.scale && company.scale !== filters.value.scale) return false;
    
    return true;
  });
});

function handleSearch() {
  console.log('Searching for:', searchQuery.value);
}

function setFilter(key, value) {
  filters.value[key] = value;
}

// 从后端加载公司数据
async function loadCompanies() {
  loading.value = true;
  try {
    const response = await api('/api/jobs/companies', { method: 'GET' });
    
    if (response && Array.isArray(response) && response.length > 0) {
      companies.value = response.map(company => ({
        id: company.id,
        name: company.name || '未知公司',
        logo: company.logo || '',
        industry: company.industry || '互联网',
        financing: '未融资',
        scale: '100-499人',
        location: company.address ? company.address.split('市')[0] + '市' : '未知',
        jobCount: Math.floor(Math.random() * 100) + 10
      }));
    } else {
      companies.value = mockCompanies;
    }
  } catch (error) {
    console.error('加载公司失败:', error);
    companies.value = mockCompanies;
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  loadCompanies();
});
</script>

<style scoped>
.page-container {
  padding-top: 20px;
  padding-bottom: 60px;
  position: relative;
}

/* 搜索栏样式 */
.search-section {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  border: 1px solid rgba(100, 180, 255, 0.15);
  margin-bottom: 20px;
  transition: all 0.3s ease;
}

.search-section:hover {
  border-color: rgba(100, 180, 255, 0.25);
}

.search-box {
  display: flex;
  max-width: 800px;
  margin: 0 auto;
  gap: 12px;
}

.search-box input {
  flex: 1;
  padding: 14px 18px;
  border: 2px solid rgba(100, 180, 255, 0.2);
  border-radius: 12px;
  font-size: 16px;
  outline: none;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(220, 230, 255, 0.95);
}

.search-box input::placeholder {
  color: rgba(180, 210, 255, 0.5);
}

.search-box input:focus {
  border-color: rgba(100, 180, 255, 0.5);
  background: rgba(255, 255, 255, 0.12);
  box-shadow: 0 0 30px rgba(0,125,255,0.2);
}

.search-box button {
  padding: 0 32px;
  font-size: 16px;
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.search-box button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s ease;
}

.search-box button:hover::before {
  left: 100%;
}

.search-box button:hover {
  box-shadow: 0 4px 20px rgba(0, 125, 255, 0.4);
  transform: translateY(-2px);
}

/* 筛选区样式 */
.filter-section {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 24px 28px;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  border: 1px solid rgba(100, 180, 255, 0.15);
  margin-bottom: 24px;
  transition: all 0.3s ease;
}

.filter-section:hover {
  border-color: rgba(100, 180, 255, 0.25);
}

.filter-row {
  display: flex;
  align-items: flex-start;
  padding: 14px 0;
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
  font-size: 14px;
}

.filter-row:last-child {
  border-bottom: none;
}

.filter-label {
  width: 80px;
  font-weight: 600;
  color: rgba(220, 230, 255, 0.95);
  padding-top: 4px;
  flex-shrink: 0;
}

.filter-options {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-options a {
  padding: 6px 14px;
  cursor: pointer;
  color: rgba(180, 210, 255, 0.7);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.filter-options a:hover {
  color: #60a5fa;
  background: rgba(100, 150, 255, 0.15);
}

.filter-options a.active {
  color: #fff;
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  box-shadow: 0 4px 15px rgba(0,125,255,0.3);
}

/* 公司列表样式 */
.company-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

@media (max-width: 1200px) {
  .company-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 900px) {
  .company-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .company-grid {
    grid-template-columns: 1fr;
  }
}

.company-card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  border: 1px solid rgba(100, 180, 255, 0.15);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 200px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.company-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(100,180,255,0.08), transparent);
  transition: left 0.6s ease;
}

.company-card:hover::before {
  left: 150%;
}

.company-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), 0 0 50px rgba(0,125,255,0.15);
  border-color: rgba(100, 180, 255, 0.3);
}

.company-top {
  display: flex;
  gap: 16px;
}

.company-logo {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  border: 1px solid rgba(100, 180, 255, 0.2);
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  box-shadow: 0 4px 15px rgba(0,125,255,0.3);
  transition: all 0.3s ease;
}

.company-card:hover .company-logo {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(0,125,255,0.4);
}

.company-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.company-info {
  flex: 1;
  overflow: hidden;
}

.company-name {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
  color: rgba(220, 230, 255, 0.95);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.3s ease;
}

.company-card:hover .company-name {
  color: #60a5fa;
}

.company-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.company-tags span {
  font-size: 12px;
  color: rgba(180, 210, 255, 0.75);
  background: rgba(100, 150, 255, 0.15);
  padding: 3px 8px;
  border-radius: 6px;
}

.company-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px dashed rgba(100, 180, 255, 0.15);
  margin-top: 16px;
}

.job-count {
  font-size: 13px;
  color: rgba(180, 210, 255, 0.7);
}

.job-count .count {
  color: #00C4CC;
  font-weight: bold;
  margin-right: 2px;
}

.btn-outline {
  padding: 6px 16px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(100, 180, 255, 0.25);
  border-radius: 8px;
  color: rgba(180, 210, 255, 0.8);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-outline:hover {
  background: rgba(100, 150, 255, 0.2);
  border-color: rgba(100, 180, 255, 0.4);
  color: #60a5fa;
}

.loading-state, .empty-state {
  text-align: center;
  padding: 80px 0;
  color: rgba(180, 210, 255, 0.6);
  font-size: 16px;
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 16px;
  border: 1px solid rgba(100, 180, 255, 0.15);
}
</style>
