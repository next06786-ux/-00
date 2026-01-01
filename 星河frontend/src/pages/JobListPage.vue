<template>
  <div class="h-job-list-page">
    <!-- Search Section -->
    <div class="h-search-section">
      <div class="shell">
        <div class="h-search-container">
          <div class="h-search-input-wrapper">
            <span class="h-search-icon"></span>
            <input 
              v-model="searchKeyword" 
              @keyup.enter="handleSearch"
              placeholder="搜索职位、公司或关键词" 
              class="h-search-input"
            />
          </div>
          <button @click="handleSearch" class="h-search-btn">搜索职位</button>
        </div>
        <div class="h-hot-keywords">
          <span>热门：</span>
          <a v-for="keyword in hotKeywords" :key="keyword" @click="quickSearch(keyword)">{{ keyword }}</a>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="shell h-main-section">
      <!-- Filter Sidebar -->
      <aside class="h-filter-sidebar animate-fadeInLeft">
        <div class="h-filter-group">
          <h3>职位类别</h3>
          <div class="h-filter-options">
            <label v-for="cat in categories" :key="cat" class="h-filter-option">
              <input type="checkbox" :value="cat" v-model="filters.categories" @change="applyFilters" />
              <span>{{ cat }}</span>
            </label>
          </div>
        </div>

        <div class="h-filter-group">
          <h3>薪资范围</h3>
          <div class="h-filter-options">
            <label v-for="salary in salaryRanges" :key="salary" class="h-filter-option">
              <input type="radio" name="salary" :value="salary" v-model="filters.salary" @change="applyFilters" />
              <span>{{ salary }}</span>
            </label>
          </div>
        </div>

        <div class="h-filter-group">
          <h3>工作经验</h3>
          <div class="h-filter-options">
            <label v-for="exp in experiences" :key="exp" class="h-filter-option">
              <input type="radio" name="experience" :value="exp" v-model="filters.experience" @change="applyFilters" />
              <span>{{ exp }}</span>
            </label>
          </div>
        </div>

        <button @click="resetFilters" class="h-reset-btn">重置筛选</button>
      </aside>

      <!-- Job List -->
      <main class="h-job-list-content animate-fadeInUp">
        <div class="h-list-header">
          <div class="h-result-count">
            <span class="h-count">{{ filteredJobs.length }}</span> 个职位
          </div>
          <div class="h-sort-options">
            <button 
              v-for="sort in sortOptions" 
              :key="sort.value"
              :class="['h-sort-btn', { active: currentSort === sort.value }]"
              @click="changeSort(sort.value)"
            >
              {{ sort.label }}
            </button>
          </div>
        </div>

        <div class="h-job-cards-container">
          <div v-if="loading" class="h-loading-state">
            <div class="h-spinner"></div>
            <p>加载中...</p>
          </div>
          
          <div v-else-if="filteredJobs.length === 0" class="h-empty-state">
            <div class="h-empty-icon"></div>
            <p>暂无符合条件的职位</p>
            <button @click="resetFilters" class="h-primary-btn">重置筛选条件</button>
          </div>
          
          <div v-else class="h-job-cards">
            <div 
              v-for="(job, index) in displayJobs" 
              :key="job.id" 
              class="h-job-card"
              :class="'stagger-' + ((index % 4) + 1)"
              @click="viewJobDetail(job)"
            >
              <div class="h-job-main">
                <div class="h-job-header">
                  <h3 class="h-job-title">{{ job.title }}</h3>
                  <span class="h-job-salary">{{ job.salary }}</span>
                </div>
                <div class="h-job-tags">
                  <span class="h-job-tag">{{ job.location }}</span>
                  <span class="h-job-tag">{{ job.experience }}</span>
                  <span class="h-job-tag">{{ job.education }}</span>
                </div>
                <p class="h-job-desc">{{ job.description }}</p>
              </div>
              <div class="h-company-section">
                <div class="h-company-info">
                  <div class="h-company-logo">{{ job.company.substring(0, 1) }}</div>
                  <div class="h-company-meta">
                    <div class="h-company-name">{{ job.company }}</div>
                    <div class="h-company-tags">
                      <span>{{ job.industry }}</span>
                      <span>{{ job.companySize }}</span>
                    </div>
                  </div>
                </div>
                <div class="h-hr-info" v-if="job.hr">
                  <span class="h-hr-status" :class="{ online: job.hr.online }"></span>
                  <span class="h-hr-name">{{ job.hr.name }}</span>
                  <span class="h-hr-label">{{ job.hr.online ? '在线' : '离线' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Pagination -->
          <div class="h-pagination" v-if="totalPages > 1">
            <button @click="prevPage" :disabled="currentPage === 1" class="h-page-btn">← 上一页</button>
            <span class="h-page-info">{{ currentPage }} / {{ totalPages }}</span>
            <button @click="nextPage" :disabled="currentPage === totalPages" class="h-page-btn">下一页 →</button>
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

const searchKeyword = ref('');
const hotKeywords = ['Java开发', '前端工程师', 'Python', '产品经理', 'UI设计', '运营'];
const filters = ref({ categories: [], salary: '', experience: '', education: '' });
const categories = ['技术', '产品', '设计', '运营', '市场', '销售', '行政', '财务'];
const salaryRanges = ['不限', '3K以下', '3-5K', '5-10K', '10-15K', '15-25K', '25-50K', '50K以上'];
const experiences = ['不限', '应届生', '1年以内', '1-3年', '3-5年', '5-10年', '10年以上'];
const currentSort = ref('comprehensive');
const sortOptions = [
  { label: '综合', value: 'comprehensive' },
  { label: '最新', value: 'newest' },
  { label: '高薪', value: 'salary' }
];
const jobs = ref([]);
const loading = ref(false);
const currentPage = ref(1);
const pageSize = 12;

const mockJobs = [
  { id: 1, title: 'Java高级开发工程师', salary: '15-25K', location: '天津', experience: '3-5年', education: '本科', description: '负责后端系统开发，参与架构设计', company: '某互联网科技公司', industry: '互联网', companySize: '500-1000人', category: '技术', hr: { name: '张经理', online: true } },
  { id: 2, title: '前端开发工程师', salary: '12-20K', location: '天津', experience: '1-3年', education: '本科', description: '负责Web前端开发，熟练使用Vue3', company: '科技创新公司', industry: '互联网', companySize: '100-500人', category: '技术', hr: { name: '李HR', online: false } },
  { id: 3, title: 'Python数据分析师', salary: '18-30K', location: '北京', experience: '3-5年', education: '硕士', description: '负责数据挖掘和分析', company: '人工智能公司', industry: 'AI', companySize: '100-500人', category: '技术', hr: { name: '王总监', online: true } },
  { id: 4, title: '产品经理', salary: '20-35K', location: '天津', experience: '3-5年', education: '本科', description: '负责产品规划和需求管理', company: '电商平台', industry: '电商', companySize: '1000人以上', category: '产品', hr: { name: '陈经理', online: true } },
  { id: 5, title: 'UI/UX设计师', salary: '10-18K', location: '天津', experience: '1-3年', education: '本科', description: '负责移动端和Web端界面设计', company: '设计工作室', industry: '设计', companySize: '50-100人', category: '设计', hr: { name: '刘老师', online: false } },
  { id: 6, title: '软件测试工程师', salary: '12-20K', location: '天津', experience: '1-3年', education: '本科', description: '负责功能测试和自动化测试', company: '软件测试公司', industry: '互联网', companySize: '100-500人', category: '技术', hr: { name: '赵主管', online: true } },
  { id: 7, title: '运维工程师', salary: '15-25K', location: '天津', experience: '3-5年', education: '本科', description: '负责服务器运维和DevOps', company: '云计算公司', industry: '云计算', companySize: '500-1000人', category: '技术', hr: { name: '孙经理', online: false } },
  { id: 8, title: '数据分析专员', salary: '8-12K', location: '天津', experience: '1-3年', education: '本科', description: '负责业务数据分析和报表制作', company: '数据服务公司', industry: '大数据', companySize: '100-500人', category: '运营', hr: { name: '周总', online: true } },
];

const filteredJobs = computed(() => {
  let result = [...jobs.value];
  if (searchKeyword.value) {
    const kw = searchKeyword.value.toLowerCase();
    result = result.filter(job => job.title.toLowerCase().includes(kw) || job.company.toLowerCase().includes(kw));
  }
  if (filters.value.categories.length > 0) {
    result = result.filter(job => filters.value.categories.includes(job.category));
  }
  if (filters.value.experience && filters.value.experience !== '不限') {
    result = result.filter(job => job.experience.includes(filters.value.experience));
  }
  if (currentSort.value === 'newest') result.reverse();
  return result;
});

const displayJobs = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  return filteredJobs.value.slice(start, start + pageSize);
});

const totalPages = computed(() => Math.ceil(filteredJobs.value.length / pageSize));

function handleSearch() { currentPage.value = 1; }
function quickSearch(keyword) { searchKeyword.value = keyword; handleSearch(); }
function applyFilters() { currentPage.value = 1; }
function resetFilters() { filters.value = { categories: [], salary: '', experience: '', education: '' }; searchKeyword.value = ''; currentPage.value = 1; }
function changeSort(sortValue) { currentSort.value = sortValue; }
function prevPage() { if (currentPage.value > 1) { currentPage.value--; window.scrollTo({ top: 0, behavior: 'smooth' }); } }
function nextPage() { if (currentPage.value < totalPages.value) { currentPage.value++; window.scrollTo({ top: 0, behavior: 'smooth' }); } }
function viewJobDetail(job) { router.push(`/job/${job.id}`); }

async function loadJobs() {
  loading.value = true;
  try {
    const response = await api('/api/jobs/search', { method: 'POST', body: JSON.stringify({ keyword: searchKeyword.value || null }) });
    if (response && Array.isArray(response) && response.length > 0) {
      jobs.value = response.map(job => ({
        id: job.id, title: job.title, salary: `${job.salaryMin || 0}-${job.salaryMax || 0}K`,
        location: job.location || '未知', experience: job.experienceRequirement || '经验不限',
        education: job.educationRequirement || '学历不限', description: job.description || '',
        company: job.companyName || '未知公司', industry: job.industry || '互联网',
        companySize: '100-500人', category: job.category || '其他', hr: { name: 'HR', online: true }
      }));
    } else { jobs.value = mockJobs; }
  } catch { jobs.value = mockJobs; }
  finally { loading.value = false; }
}

onMounted(() => {
  loadJobs();
  if (route.query.keyword) searchKeyword.value = route.query.keyword;
});
</script>


<style scoped>
.h-job-list-page {
  background: transparent;
  min-height: 100vh;
  position: relative;
}

/* Search Section */
.h-search-section {
  background: rgba(10, 15, 30, 0.75);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: var(--h-space-8) 0;
  border-bottom: 1px solid rgba(100, 180, 255, 0.15);
  position: relative;
  z-index: 10;
}

.h-search-container {
  display: flex;
  gap: var(--h-space-3);
  margin-bottom: var(--h-space-4);
}

.h-search-input-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--h-space-3);
  padding: 0 var(--h-space-5);
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid rgba(100, 180, 255, 0.2);
  border-radius: var(--h-radius-lg);
  transition: all var(--h-duration-fast) var(--h-ease-out);
}

.h-search-input-wrapper:focus-within {
  border-color: rgba(100, 180, 255, 0.5);
  background: rgba(255, 255, 255, 0.12);
  box-shadow: 0 0 30px rgba(0,125,255,0.2);
}

.h-search-icon {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(180, 210, 255, 0.5);
  border-radius: 50%;
  position: relative;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.h-search-input-wrapper:focus-within .h-search-icon {
  border-color: #60a5fa;
}

.h-search-icon::after {
  content: '';
  position: absolute;
  width: 6px;
  height: 2px;
  background: rgba(180, 210, 255, 0.5);
  bottom: -2px;
  right: -4px;
  transform: rotate(45deg);
}

.h-search-input {
  flex: 1;
  height: 52px;
  border: none;
  background: transparent;
  font-size: var(--h-font-size-base);
  color: rgba(220, 230, 255, 0.95);
  outline: none;
}

.h-search-input::placeholder {
  color: rgba(180, 210, 255, 0.5);
}

.h-search-btn {
  height: 52px;
  padding: 0 var(--h-space-8);
  background: var(--h-primary-gradient);
  color: var(--h-text-inverse);
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-medium);
  border-radius: var(--h-radius-lg);
  transition: all var(--h-duration-fast) var(--h-ease-out);
  position: relative;
  overflow: hidden;
}

.h-search-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s ease;
}

.h-search-btn:hover::before {
  left: 100%;
}

.h-search-btn:hover {
  box-shadow: 0 4px 20px rgba(0, 125, 255, 0.4);
  transform: translateY(-2px);
}

.h-hot-keywords {
  display: flex;
  align-items: center;
  gap: var(--h-space-3);
  font-size: var(--h-font-size-sm);
  color: rgba(180, 210, 255, 0.6);
}

.h-hot-keywords a {
  color: rgba(180, 210, 255, 0.8);
  cursor: pointer;
  transition: color var(--h-duration-fast) var(--h-ease-out);
}

.h-hot-keywords a:hover {
  color: #60a5fa;
}

/* Main Section */
.h-main-section {
  display: flex;
  gap: var(--h-space-6);
  padding: var(--h-space-6) var(--h-space-4);
  align-items: flex-start;
  position: relative;
  z-index: 5;
}

/* Filter Sidebar */
.h-filter-sidebar {
  width: 260px;
  flex-shrink: 0;
  background: rgba(15, 15, 15, 0.95);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  position: sticky;
  top: 88px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  max-height: calc(100vh - 120px);
  overflow-y: auto;
}

.h-filter-sidebar::-webkit-scrollbar {
  width: 6px;
}

.h-filter-sidebar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.02);
  border-radius: 3px;
}

.h-filter-sidebar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  transition: background 0.3s;
}

.h-filter-sidebar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}

.h-filter-sidebar:hover {
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.12);
}

.h-filter-group {
  margin-bottom: 28px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.h-filter-group:last-of-type {
  border-bottom: none;
  margin-bottom: 20px;
  padding-bottom: 0;
}

.h-filter-group h3 {
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 16px;
  letter-spacing: 0.3px;
  text-transform: none;
  position: relative;
  padding-left: 12px;
}

.h-filter-group h3::before {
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

.h-filter-options {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.h-filter-option {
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

.h-filter-option:hover {
  color: rgba(255, 255, 255, 0.95);
  background: rgba(255, 255, 255, 0.05);
  transform: translateX(2px);
}

.h-filter-option input[type="checkbox"],
.h-filter-option input[type="radio"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #007DFF;
  flex-shrink: 0;
}

.h-filter-option input[type="checkbox"]:checked + span,
.h-filter-option input[type="radio"]:checked + span {
  color: #ffffff;
  font-weight: 500;
}

.h-filter-option span {
  flex: 1;
  transition: all 0.25s ease;
}

.h-reset-btn {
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

.h-reset-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.15);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.h-reset-btn:active {
  transform: translateY(0);
}

/* Job List Content */
.h-job-list-content {
  flex: 1;
  min-width: 0;
}

.h-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: var(--h-space-4) var(--h-space-5);
  border-radius: var(--h-radius-lg);
  margin-bottom: var(--h-space-4);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.h-result-count {
  font-size: var(--h-font-size-sm);
  color: rgba(180, 210, 255, 0.7);
}

.h-count {
  font-size: var(--h-font-size-xl);
  font-weight: var(--h-font-weight-bold);
  color: #60a5fa;
  margin-right: var(--h-space-1);
}

.h-sort-options {
  display: flex;
  gap: var(--h-space-2);
}

.h-sort-btn {
  padding: var(--h-space-2) var(--h-space-4);
  font-size: var(--h-font-size-sm);
  color: rgba(180, 210, 255, 0.7);
  border-radius: var(--h-radius-full);
  transition: all var(--h-duration-fast) var(--h-ease-out);
}

.h-sort-btn:hover {
  color: #60a5fa;
}

.h-sort-btn.active {
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(0,125,255,0.4);
}

/* Job Cards */
.h-job-cards {
  display: flex;
  flex-direction: column;
  gap: var(--h-space-4);
}

.h-job-card {
  display: flex;
  gap: var(--h-space-5);
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: var(--h-radius-lg);
  padding: var(--h-space-5);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  transition: all var(--h-duration-normal) var(--h-ease-out);
  border: 1px solid rgba(100, 180, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.h-job-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(100,180,255,0.08), transparent);
  transition: left 0.6s ease;
}

.h-job-card:hover::before {
  left: 150%;
}

.h-job-card:hover {
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.4), 0 0 40px rgba(0,125,255,0.15);
  transform: translateY(-4px);
  border-color: rgba(100, 180, 255, 0.25);
}

.h-job-main {
  flex: 1;
  min-width: 0;
}

.h-job-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--h-space-3);
}

.h-job-title {
  font-size: var(--h-font-size-lg);
  font-weight: var(--h-font-weight-semibold);
  color: rgba(220, 230, 255, 0.95);
  transition: color 0.3s ease;
}

.h-job-card:hover .h-job-title {
  color: #60a5fa;
}

.h-job-salary {
  font-size: var(--h-font-size-lg);
  font-weight: var(--h-font-weight-bold);
  color: #f59e0b;
  white-space: nowrap;
}

.h-job-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--h-space-2);
  margin-bottom: var(--h-space-3);
}

.h-job-tag {
  padding: var(--h-space-1) var(--h-space-3);
  background: rgba(100, 150, 255, 0.15);
  color: rgba(180, 210, 255, 0.85);
  font-size: var(--h-font-size-xs);
  border-radius: var(--h-radius-sm);
}

.h-job-desc {
  font-size: var(--h-font-size-sm);
  color: rgba(180, 210, 255, 0.6);
  line-height: var(--h-line-height-relaxed);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.h-company-section {
  width: 220px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: var(--h-space-4);
  padding-left: var(--h-space-5);
  border-left: 1px solid rgba(100, 180, 255, 0.1);
}

.h-company-info {
  display: flex;
  gap: var(--h-space-3);
}

.h-company-logo {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  color: white;
  font-size: var(--h-font-size-lg);
  font-weight: var(--h-font-weight-bold);
  border-radius: var(--h-radius-md);
  box-shadow: 0 4px 15px rgba(0,125,255,0.3);
  transition: all 0.3s ease;
}

.h-job-card:hover .h-company-logo {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(0,125,255,0.4);
}

.h-company-name {
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  color: rgba(220, 230, 255, 0.9);
  margin-bottom: var(--h-space-1);
}

.h-company-tags {
  display: flex;
  gap: var(--h-space-2);
  font-size: var(--h-font-size-xs);
  color: rgba(180, 210, 255, 0.6);
}

.h-hr-info {
  display: flex;
  align-items: center;
  gap: var(--h-space-2);
  padding: var(--h-space-2) var(--h-space-3);
  background: rgba(100, 150, 255, 0.1);
  border-radius: var(--h-radius-md);
  font-size: var(--h-font-size-xs);
}

.h-hr-status {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(180, 210, 255, 0.4);
}

.h-hr-status.online {
  background: #22c55e;
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.5);
}

.h-hr-name {
  color: rgba(180, 210, 255, 0.8);
  flex: 1;
}

.h-hr-label {
  color: rgba(180, 210, 255, 0.5);
}

/* Loading & Empty States */
.h-loading-state,
.h-empty-state {
  text-align: center;
  padding: var(--h-space-16);
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--h-radius-xl);
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.h-spinner {
  width: 40px;
  height: 40px;
  margin: 0 auto var(--h-space-4);
  border: 3px solid rgba(100, 180, 255, 0.2);
  border-top-color: #60a5fa;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  box-shadow: 0 0 20px rgba(0,125,255,0.3);
}

.h-empty-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--h-space-4);
  background: rgba(100, 150, 255, 0.1);
  border-radius: 50%;
  position: relative;
}

.h-empty-icon::before {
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

.h-empty-icon::after {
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

.h-empty-state p {
  color: rgba(180, 210, 255, 0.6);
  margin-bottom: var(--h-space-4);
}

.h-primary-btn {
  padding: var(--h-space-3) var(--h-space-6);
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  color: white;
  font-size: var(--h-font-size-sm);
  border-radius: var(--h-radius-md);
}

/* Pagination */
.h-pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--h-space-5);
  margin-top: var(--h-space-6);
  padding: var(--h-space-5);
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--h-radius-lg);
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.h-page-btn {
  padding: var(--h-space-2) var(--h-space-5);
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  color: white;
  font-size: var(--h-font-size-sm);
  border-radius: var(--h-radius-md);
  transition: all var(--h-duration-fast) var(--h-ease-out);
  position: relative;
  overflow: hidden;
}

.h-page-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.4s ease;
}

.h-page-btn:hover:not(:disabled)::before {
  left: 100%;
}

.h-page-btn:hover:not(:disabled) {
  box-shadow: 0 4px 20px rgba(0, 125, 255, 0.5);
  transform: translateY(-2px);
}

.h-page-btn:disabled {
  background: rgba(100, 150, 255, 0.2);
  color: rgba(180, 210, 255, 0.4);
  cursor: not-allowed;
}

.h-page-info {
  font-size: var(--h-font-size-sm);
  color: rgba(180, 210, 255, 0.7);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Responsive */
@media (max-width: 1024px) {
  .h-main-section {
    flex-direction: column;
  }
  
  .h-filter-sidebar {
    width: 100%;
    position: static;
  }
  
  .h-filter-options {
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .h-company-section {
    display: none;
  }
}
</style>
