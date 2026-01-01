<template>
  <div class="company-list-page">
    <!-- 搜索栏 -->
    <div class="search-section">
      <div class="shell">
        <div class="search-container">
          <input 
            v-model="searchKeyword" 
            @keyup.enter="handleSearch"
            placeholder="搜索公司名称或关键词" 
            class="search-input"
          />
          <button @click="handleSearch" class="search-btn">搜索公司</button>
        </div>
        <div class="hot-keywords">
          <span>热门搜索：</span>
          <a v-for="keyword in hotKeywords" :key="keyword" @click="quickSearch(keyword)">{{ keyword }}</a>
        </div>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="shell main-section">
      <!-- 左侧筛选栏 -->
      <aside class="filter-sidebar">
        <div class="filter-group">
          <h3 class="filter-title">行业领域</h3>
          <div class="filter-options">
            <label v-for="industry in industries" :key="industry" class="filter-option">
              <input type="checkbox" :value="industry" v-model="filters.industries" @change="applyFilters" />
              <span>{{ industry }}</span>
            </label>
          </div>
        </div>

        <div class="filter-group">
          <h3 class="filter-title">融资阶段</h3>
          <div class="filter-options">
            <label v-for="stage in fundingStages" :key="stage" class="filter-option">
              <input type="radio" name="funding" :value="stage" v-model="filters.fundingStage" @change="applyFilters" />
              <span>{{ stage }}</span>
            </label>
          </div>
        </div>

        <div class="filter-group">
          <h3 class="filter-title">公司规模</h3>
          <div class="filter-options">
            <label v-for="size in companySizes" :key="size" class="filter-option">
              <input type="radio" name="size" :value="size" v-model="filters.companySize" @change="applyFilters" />
              <span>{{ size }}</span>
            </label>
          </div>
        </div>

        <div class="filter-actions">
          <button @click="resetFilters" class="btn-reset">重置筛选</button>
        </div>
      </aside>

      <!-- 右侧公司列表 -->
      <main class="company-list-content">
        <div class="list-header">
          <div class="result-count">
            <span class="count">{{ filteredCompanies.length }}</span> 家公司
          </div>
          <div class="sort-options">
            <a 
              v-for="sort in sortOptions" 
              :key="sort.value"
              :class="{ active: currentSort === sort.value }"
              @click="changeSort(sort.value)"
            >
              {{ sort.label }}
            </a>
          </div>
        </div>

        <div class="company-cards-container">
          <div v-if="loading" class="loading-state">
            <div class="spinner"></div>
            <p>加载中...</p>
          </div>
          <div v-else-if="filteredCompanies.length === 0" class="empty-state">
            <div class="empty-icon"></div>
            <p>暂无符合条件的公司</p>
            <button @click="resetFilters" class="btn-primary">重置筛选条件</button>
          </div>
          <div v-else class="company-cards">
            <div 
              v-for="company in displayCompanies" 
              :key="company.id" 
              class="company-card"
              @click="viewCompanyDetail(company)"
            >
              <div class="company-header">
                <div class="company-logo">
                  <img v-if="company.logo" :src="company.logo" :alt="company.name" />
                  <span v-else class="logo-placeholder">{{ company.name.substring(0, 2) }}</span>
                </div>
                <div class="company-basic">
                  <h3 class="company-name">{{ company.name }}</h3>
                  <div class="company-tags">
                    <span class="tag">{{ company.industry }}</span>
                    <span class="tag" v-if="company.fundingStage">{{ company.fundingStage }}</span>
                    <span class="tag">{{ company.companySize }}</span>
                  </div>
                </div>
              </div>
              
              <div class="company-desc">{{ company.description }}</div>
              
              <div class="company-address" v-if="company.address">
                <span class="icon"></span> {{ company.address }}
              </div>

              <div class="company-jobs" v-if="company.hotJobs && company.hotJobs.length > 0">
                <div class="jobs-title">热招职位</div>
                <div class="jobs-list">
                  <div 
                    v-for="job in company.hotJobs.slice(0, 3)" 
                    :key="job.id"
                    class="job-item"
                    @click.stop="viewJobDetail(job)"
                  >
                    <span class="job-name">{{ job.title }}</span>
                    <span class="job-salary">{{ job.salary }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 分页 -->
          <div class="pagination" v-if="totalPages > 1">
            <button @click="prevPage" :disabled="currentPage === 1">上一页</button>
            <span class="page-info">{{ currentPage }} / {{ totalPages }}</span>
            <button @click="nextPage" :disabled="currentPage === totalPages">下一页</button>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { api } from '../components/api';

const router = useRouter();
const route = useRoute();

// 搜索关键词
const searchKeyword = ref('');
const hotKeywords = ['互联网', '金融', 'AI', '电商', '教育', '医疗'];

// 筛选条件
const filters = ref({
  industries: [],
  fundingStage: '',
  companySize: ''
});

// 筛选选项
const industries = ['互联网', '金融', '教育', '医疗', '电商', '游戏', '企业服务', '硬件'];
const fundingStages = ['不限', '未融资', '天使轮', 'A轮', 'B轮', 'C轮及以上', '已上市'];
const companySizes = ['不限', '0-20人', '20-99人', '100-499人', '500-999人', '1000-9999人', '10000人以上'];

// 排序
const currentSort = ref('comprehensive');
const sortOptions = [
  { label: '综合排序', value: 'comprehensive' },
  { label: '最新注册', value: 'newest' }
];

// 公司数据
const companies = ref([]);
const loading = ref(false);
const currentPage = ref(1);
const pageSize = 12;

// 筛选后的公司列表
const filteredCompanies = computed(() => {
  let result = [...companies.value];

  // 关键词搜索
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase();
    result = result.filter(company => 
      company.name.toLowerCase().includes(keyword) ||
      (company.description && company.description.toLowerCase().includes(keyword)) ||
      (company.industry && company.industry.toLowerCase().includes(keyword))
    );
  }

  // 行业筛选
  if (filters.value.industries.length > 0) {
    result = result.filter(company => 
      filters.value.industries.some(industry => 
        company.industry && company.industry.includes(industry)
      )
    );
  }

  // 融资阶段筛选
  if (filters.value.fundingStage && filters.value.fundingStage !== '不限') {
    result = result.filter(company => 
      company.fundingStage === filters.value.fundingStage
    );
  }

  // 规模筛选
  if (filters.value.companySize && filters.value.companySize !== '不限') {
    result = result.filter(company => 
      company.companySize === filters.value.companySize
    );
  }

  // 排序
  if (currentSort.value === 'newest') {
    result.reverse();
  }

  return result;
});

// 分页后的公司列表
const displayCompanies = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  const end = start + pageSize;
  return filteredCompanies.value.slice(start, end);
});

// 总页数
const totalPages = computed(() => {
  return Math.ceil(filteredCompanies.value.length / pageSize);
});

// 方法
function handleSearch() {
  currentPage.value = 1;
  applyFilters();
}

function quickSearch(keyword) {
  searchKeyword.value = keyword;
  handleSearch();
}

function applyFilters() {
  currentPage.value = 1;
}

function resetFilters() {
  filters.value = {
    industries: [],
    fundingStage: '',
    companySize: ''
  };
  searchKeyword.value = '';
  currentPage.value = 1;
}

function changeSort(sortValue) {
  currentSort.value = sortValue;
}

function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value--;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function nextPage() {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function viewCompanyDetail(company) {
  // 跳转到公司详情页（暂时先打印）
  console.log('查看公司详情:', company);
  // router.push(`/companies/${company.id}`);
}

function viewJobDetail(job) {
  // 跳转到职位详情
  router.push('/jobs');
}

// 加载公司数据
async function loadCompanies() {
  loading.value = true;
  try {
    // 从后端加载真实数据
    const companiesData = await api('/api/jobs/companies', {
      method: 'GET'
    });
    
    // 转换后端数据格式为前端格式
    companies.value = (companiesData || []).map(company => ({
      id: company.id,
      name: company.name || '未知公司',
      industry: company.industry || '互联网',
      description: company.description || '暂无介绍',
      address: company.address || '',
      website: company.website || '',
      logo: company.logo || '',
      fundingStage: '未融资', // 后端暂无该字段
      companySize: '100-499人', // 后端暂无该字段
      hotJobs: [] // 后端暂无该字段，可以之后单独加载
    }));
    
  } catch (error) {
    console.error('加载公司失败:', error);
    companies.value = [];
  } finally {
    loading.value = false;
  }
}

// 初始化
onMounted(() => {
  loadCompanies();
  
  // 如果从首页带过来搜索关键词
  if (route.query.keyword) {
    searchKeyword.value = route.query.keyword;
  }
});
</script>

<style scoped>
.company-list-page {
  background: transparent;
  min-height: 100vh;
  position: relative;
}

/* 搜索区域 */
.search-section {
  background: rgba(10, 15, 30, 0.75);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 30px 0;
  box-shadow: 0 2px 20px rgba(0,0,0,0.2);
  margin-bottom: 20px;
  position: relative;
  z-index: 10;
  border-bottom: 1px solid rgba(100, 180, 255, 0.15);
}

.search-container {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.search-input {
  flex: 1;
  height: 48px;
  padding: 0 20px;
  border: 2px solid rgba(100, 180, 255, 0.2);
  border-radius: 8px;
  font-size: 15px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(220, 230, 255, 0.95);
  transition: all 0.2s;
}

.search-input::placeholder {
  color: rgba(180, 210, 255, 0.5);
}

.search-input:focus {
  border-color: rgba(100, 180, 255, 0.5);
  background: rgba(255, 255, 255, 0.12);
  outline: none;
  box-shadow: 0 0 20px rgba(0,125,255,0.2);
}

.search-btn {
  width: 140px;
  height: 48px;
  background: var(--h-primary-gradient, linear-gradient(135deg, #007DFF 0%, #00C4CC 100%));
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.search-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s ease;
}

.search-btn:hover::before {
  left: 100%;
}

.search-btn:hover {
  box-shadow: 0 4px 20px rgba(0,125,255,0.4);
  transform: translateY(-2px);
}

.hot-keywords {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: rgba(180, 210, 255, 0.6);
}

.hot-keywords a {
  color: rgba(180, 210, 255, 0.8);
  cursor: pointer;
  transition: color 0.2s;
}

.hot-keywords a:hover {
  color: #60a5fa;
}

/* 主内容区 */
.main-section {
  display: flex;
  gap: 20px;
  padding-top: 20px;
  padding-bottom: 60px;
  align-items: flex-start;
  position: relative;
  z-index: 5;
}

/* 左侧筛选栏 */
.filter-sidebar {
  width: 260px;
  flex-shrink: 0;
  background: rgba(15, 15, 15, 0.95);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  position: sticky;
  top: 76px;
  max-height: calc(100vh - 96px);
  overflow-y: auto;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.filter-sidebar::-webkit-scrollbar {
  width: 6px;
}

.filter-sidebar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.02);
  border-radius: 3px;
}

.filter-sidebar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  transition: background 0.3s;
}

.filter-sidebar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}

.filter-sidebar:hover {
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.12);
}

.filter-group {
  margin-bottom: 28px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.filter-group:last-of-type {
  border-bottom: none;
  margin-bottom: 20px;
  padding-bottom: 0;
}

.filter-title {
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 16px;
  letter-spacing: 0.3px;
  text-transform: none;
  position: relative;
  padding-left: 12px;
}

.filter-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 16px;
  background: linear-gradient(180deg, #007DFF 0%, #00C4CC 100%);
  border-radius: 2px;
}

.filter-options {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.filter-option {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.65);
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  background: transparent;
}

.filter-option:hover {
  color: rgba(255, 255, 255, 0.95);
  background: rgba(255, 255, 255, 0.05);
  transform: translateX(2px);
}

.filter-option input[type="checkbox"],
.filter-option input[type="radio"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #007DFF;
  flex-shrink: 0;
}

.filter-option input[type="checkbox"]:checked + span,
.filter-option input[type="radio"]:checked + span {
  color: #ffffff;
  font-weight: 500;
}

.filter-option span {
  flex: 1;
  transition: all 0.25s ease;
}

.filter-actions {
  margin-top: 20px;
}

.btn-reset {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  font-weight: 500;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  letter-spacing: 0.3px;
}

.btn-reset:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.15);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.btn-reset:active {
  transform: translateY(0);
}

/* 右侧公司列表 */
.company-list-content {
  flex: 1;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 16px 20px;
  border-radius: 12px;
  margin-bottom: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.result-count {
  font-size: 14px;
  color: rgba(180, 210, 255, 0.7);
}

.result-count .count {
  color: #60a5fa;
  font-weight: 600;
  font-size: 18px;
  margin-right: 4px;
}

.sort-options {
  display: flex;
  gap: 20px;
}

.sort-options a {
  font-size: 14px;
  color: rgba(180, 210, 255, 0.7);
  cursor: pointer;
  transition: color 0.2s;
  position: relative;
  padding-bottom: 4px;
}

.sort-options a:hover {
  color: #60a5fa;
}

.sort-options a.active {
  color: #60a5fa;
  font-weight: 500;
}

.sort-options a.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: #60a5fa;
}

/* 公司卡片 */
.company-cards-container {
  min-height: 500px;
}

.company-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 16px;
}

.company-card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border: 1px solid rgba(100, 180, 255, 0.1);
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
  background: linear-gradient(90deg, transparent, rgba(100, 180, 255, 0.08), transparent);
  transition: left 0.6s ease;
}

.company-card:hover::before {
  left: 150%;
}

.company-card:hover {
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.4), 0 0 40px rgba(100, 180, 255, 0.15);
  transform: translateY(-6px);
  border-color: rgba(100, 180, 255, 0.25);
}

.company-header {
  display: flex;
  gap: 16px;
}

.company-logo {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(135deg, rgba(100, 150, 255, 0.2) 0%, rgba(0, 125, 255, 0.2) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(100, 180, 255, 0.15);
  transition: all 0.3s ease;
}

.company-card:hover .company-logo {
  transform: scale(1.05);
  box-shadow: 0 4px 20px rgba(100, 180, 255, 0.3);
}

.company-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.logo-placeholder {
  font-size: 20px;
  font-weight: 600;
  background: linear-gradient(135deg, #60a5fa 0%, #007DFF 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.company-basic {
  flex: 1;
}

.company-name {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 8px;
  color: rgba(220, 230, 255, 0.95);
}

.company-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(100, 150, 255, 0.15);
  border-radius: 4px;
  font-size: 12px;
  color: rgba(180, 210, 255, 0.85);
}

.company-desc {
  font-size: 14px;
  color: rgba(180, 210, 255, 0.6);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.company-address {
  font-size: 13px;
  color: rgba(180, 210, 255, 0.5);
  display: flex;
  align-items: center;
  gap: 6px;
}

.company-address .icon {
  font-size: 14px;
}

.company-jobs {
  border-top: 1px solid rgba(100, 180, 255, 0.1);
  padding-top: 16px;
}

.jobs-title {
  font-size: 13px;
  color: rgba(180, 210, 255, 0.5);
  margin-bottom: 8px;
}

.jobs-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.job-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: rgba(100, 150, 255, 0.1);
  border-radius: 6px;
  transition: background 0.2s;
}

.job-item:hover {
  background: rgba(100, 150, 255, 0.18);
}

.job-name {
  font-size: 14px;
  color: rgba(220, 230, 255, 0.9);
}

.job-salary {
  font-size: 14px;
  font-weight: 500;
  color: #f59e0b;
}

/* 加载和空状态 */
.loading-state,
.empty-state {
  text-align: center;
  padding: 80px 20px;
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 12px;
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.spinner {
  width: 40px;
  height: 40px;
  margin: 0 auto 20px;
  border: 4px solid rgba(100, 180, 255, 0.2);
  border-top-color: #60a5fa;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  box-shadow: 0 0 20px rgba(0,125,255,0.3);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.empty-state p {
  font-size: 16px;
  color: rgba(180, 210, 255, 0.6);
  margin-bottom: 20px;
}

.empty-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 20px;
  background: rgba(100, 150, 255, 0.1);
  border-radius: 50%;
  position: relative;
}

.empty-icon::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 32px;
  height: 32px;
  border: 3px solid rgba(180, 210, 255, 0.4);
  border-radius: 50%;
}

.empty-icon::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background: rgba(180, 210, 255, 0.4);
  border-radius: 50%;
  box-shadow: 12px 0 0 rgba(180, 210, 255, 0.4), -12px 0 0 rgba(180, 210, 255, 0.4);
}

/* 分页 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 30px;
  padding: 20px;
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 12px;
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.pagination button {
  padding: 8px 20px;
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.pagination button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.4s ease;
}

.pagination button:hover:not(:disabled)::before {
  left: 100%;
}

.pagination button:hover:not(:disabled) {
  box-shadow: 0 4px 20px rgba(0,125,255,0.5);
  transform: translateY(-2px);
}

.pagination button:disabled {
  background: rgba(100, 150, 255, 0.2);
  color: rgba(180, 210, 255, 0.4);
  cursor: not-allowed;
}

.page-info {
  font-size: 14px;
  color: rgba(180, 210, 255, 0.7);
}
</style>
