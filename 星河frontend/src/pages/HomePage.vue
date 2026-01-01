<template>
  <div class="home-page">
    <!-- Hero Banner -->
    <section class="h-hero">
      <!-- 丁达尔光束效果 -->
      <div class="tyndall-beams">
        <div class="tyndall-beam beam-1"></div>
        <div class="tyndall-beam beam-2"></div>
        <div class="tyndall-beam beam-3"></div>
        <div class="tyndall-beam beam-4"></div>
        <div class="tyndall-beam beam-5"></div>
        <div class="tyndall-smoke"></div>
      </div>
      <div class="shell h-hero__content">
        <div class="h-hero__text">
          <h1 class="h-hero__title animate-fadeInUp">
            <span class="h-hero__title-line">找工作</span>
            <span class="h-hero__title-highlight">上招聘天地</span>
          </h1>
          <p class="h-hero__subtitle animate-fadeInUp stagger-1">
            海量职位，精准匹配，极速入职
          </p>
          <div class="h-hero__search animate-fadeInUp stagger-2">
            <div class="h-hero__search-wrapper">
              <span class="h-hero__search-icon"></span>
              <input 
                type="text" 
                v-model="searchKeyword" 
                placeholder="搜索职位、公司或关键词" 
                class="h-hero__input" 
                @keyup.enter="handleSearch" 
              />
              <button class="h-hero__search-btn" @click="handleSearch">
                搜索
              </button>
            </div>
          </div>
          <div class="h-hero__tags animate-fadeInUp stagger-3">
            <span 
              class="h-hero__tag" 
              v-for="tag in ['Java', '前端', '产品经理', 'UI设计', 'Python', '数据分析']" 
              :key="tag"
              @click="searchKeyword = tag; handleSearch()"
            >
              {{ tag }}
            </span>
          </div>
        </div>
        
        <!-- Stats Cards -->
        <div class="h-hero__stats">
          <div 
            class="h-stat-card animate-fadeInUp" 
            v-for="(stat, index) in stats" 
            :key="stat.label"
            :class="'stagger-' + (index + 1)"
          >
            <div class="h-stat-card__icon" :class="stat.iconClass"></div>
            <div class="h-stat-card__num">{{ stat.display }}</div>
            <div class="h-stat-card__label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <div class="shell">
      <!-- Category Section with Hover Effects -->
      <section class="h-category" ref="categorySection">
        <div class="h-section__header">
          <h2 class="h-section__title">
            <span class="h-section__icon h-section__icon--category"></span>
            职位分类
          </h2>
        </div>
        <div class="h-category__grid">
          <div 
            class="h-category__item" 
            v-for="(cat, index) in categories" 
            :key="cat.name" 
            @click="selectCategory(cat)"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="h-category__icon" :class="cat.iconClass"></div>
            <div class="h-category__content">
              <div class="h-category__title">{{ cat.name }}</div>
              <div class="h-category__subs">
                <span v-for="sub in cat.subs.slice(0, 3)" :key="sub">{{ sub }}</span>
              </div>
            </div>
            <div class="h-category__arrow">→</div>
            <div class="h-category__shine"></div>
          </div>
        </div>
      </section>

      <!-- Hot Jobs Section -->
      <section class="h-section">
        <div class="h-section__header">
          <h2 class="h-section__title">
            <span class="h-section__icon h-section__icon--hot"></span>
            热门职位
            <span class="h-section__badge pulse-badge">HOT</span>
          </h2>
          <div class="h-section__tabs">
            <button 
              v-for="tab in jobTabs" 
              :key="tab.value"
              :class="['h-tab', { active: jobTab === tab.value }]" 
              @click="jobTab = tab.value"
            >
              {{ tab.label }}
            </button>
          </div>
        </div>
        
        <div class="h-job-grid">
          <div 
            class="h-job-card animate-fadeInUp" 
            v-for="(job, index) in displayJobs" 
            :key="job.id"
            :class="'stagger-' + ((index % 4) + 1)"
            @click="viewJobDetail(job)"
          >
            <div class="h-job-card__header">
              <h3 class="h-job-card__title">{{ job.title }}</h3>
              <span class="h-job-card__salary">{{ job.salary }}</span>
            </div>
            <div class="h-job-card__tags">
              <span class="h-job-card__tag" v-for="tag in [job.experience, job.education, job.skill]" :key="tag">
                {{ tag }}
              </span>
            </div>
            <div class="h-job-card__company">
              <div class="h-job-card__logo">{{ job.company.charAt(0) }}</div>
              <div class="h-job-card__info">
                <div class="h-job-card__company-name">{{ job.company }}</div>
                <div class="h-job-card__industry">{{ job.industry }}</div>
              </div>
            </div>
            <div class="h-job-card__shine"></div>
          </div>
        </div>
        
        <div class="h-section__more">
          <RouterLink to="/jobs" class="h-more-btn">
            <span>查看更多职位</span>
            <span class="btn-arrow">→</span>
          </RouterLink>
        </div>
      </section>

      <!-- Features Section -->
      <section class="h-features">
        <div class="h-section__header">
          <h2 class="h-section__title">
            <span class="h-section__icon h-section__icon--star"></span>
            为什么选择我们
          </h2>
        </div>
        <div class="h-features__grid">
          <div 
            class="h-feature-card" 
            v-for="(feature, index) in features" 
            :key="feature.title"
            :style="{ animationDelay: `${index * 150}ms` }"
          >
            <div class="h-feature-card__icon" :class="feature.iconClass">
              <div class="h-feature-card__icon-glow"></div>
            </div>
            <h3 class="h-feature-card__title">{{ feature.title }}</h3>
            <p class="h-feature-card__desc">{{ feature.desc }}</p>
            <div class="h-feature-card__number">0{{ index + 1 }}</div>
          </div>
        </div>
      </section>

      <!-- Info Cards Section -->
      <section class="h-info-section">
        <div class="h-info-card">
          <div class="h-info-card__header">
            <h3>
              <span class="h-info-icon h-info-icon--calendar"></span>
              近期招聘会
            </h3>
            <RouterLink to="/public" class="h-info-card__more">查看更多 →</RouterLink>
          </div>
          <ul class="h-info-card__list">
            <li v-for="event in events" :key="event.date" @click="goToPublic">
              <span class="h-info-card__date">{{ event.date }}</span>
              <span class="h-info-card__text">{{ event.title }}</span>
              <span class="h-info-card__arrow">→</span>
            </li>
          </ul>
        </div>
        
        <div class="h-info-card">
          <div class="h-info-card__header">
            <h3>
              <span class="h-info-icon h-info-icon--news"></span>
              职场资讯
            </h3>
            <RouterLink to="/public" class="h-info-card__more">查看更多 →</RouterLink>
          </div>
          <ul class="h-info-card__list">
            <li v-for="news in newsList" :key="news.title" @click="goToPublic">
              <span class="h-info-card__badge" :class="news.badgeClass">{{ news.badge }}</span>
              <span class="h-info-card__text">{{ news.title }}</span>
              <span class="h-info-card__arrow">→</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '../components/api';

const router = useRouter();
const jobTab = ref('hot');
const searchKeyword = ref('');
const categorySection = ref(null);
const loading = ref(false);

// 统计数据
const stats = ref([
  { value: 100000, display: '10W+', label: '在线职位', iconClass: 'h-stat-card__icon--jobs' },
  { value: 50000, display: '5W+', label: '入驻企业', iconClass: 'h-stat-card__icon--company' },
  { value: 98, display: '98%', label: '回复率', iconClass: 'h-stat-card__icon--rate' }
]);

// 3D 卡片效果状态
const statStyles = ref([{}, {}, {}]);

function handleStatHover(e, index) {
  // 添加悬停效果
}

function handleStatLeave(index) {
  statStyles.value[index] = {};
}

function handleStatMove(e, index) {
  // 移除了鼠标跟随光晕效果，保留3D卡片效果
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = (y - centerY) / 10;
  const rotateY = (centerX - x) / 10;
  
  statStyles.value[index] = {
    transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`
  };
}

const jobTabs = [
  { label: '热门', value: 'hot' },
  { label: '最新', value: 'new' },
  { label: '高薪', value: 'high' }
];

const categories = [
  { name: '互联网 / AI', subs: ['Java', '前端', '测试', '运维', '产品经理'], iconClass: 'icon--tech' },
  { name: '电子 / 通信', subs: ['嵌入式', '硬件工程师', '通信工程师'], iconClass: 'icon--electronic' },
  { name: '销售 / 运营', subs: ['销售经理', '新媒体运营', '客服'], iconClass: 'icon--sales' },
  { name: '金融 / 财务', subs: ['会计', '审计', '投资顾问'], iconClass: 'icon--finance' },
  { name: '教育 / 培训', subs: ['教师', '课程顾问', '培训讲师'], iconClass: 'icon--education' },
];

const features = [
  { title: '智能匹配', desc: 'AI算法精准推荐，找到最适合你的职位', iconClass: 'icon--ai' },
  { title: '极速响应', desc: '企业平均响应时间小于24小时', iconClass: 'icon--speed' },
  { title: '真实可靠', desc: '所有企业经过严格审核认证', iconClass: 'icon--verify' },
  { title: '全程保障', desc: '从投递到入职，全程跟踪服务', iconClass: 'icon--shield' }
];

const events = [
  { date: '12-28', title: '天津市2025年春季大型人才招聘会' },
  { date: '12-30', title: '高新技术产业园区专场招聘' },
  { date: '01-05', title: '高校毕业生就业双选会' }
];

const newsList = [
  { badge: '攻略', badgeClass: 'h-info-card__badge--primary', title: '面试中如何回答"你的缺点是什么"？' },
  { badge: '热点', badgeClass: 'h-info-card__badge--warning', title: '2025年互联网行业薪资报告发布' },
  { badge: '法规', badgeClass: 'h-info-card__badge--success', title: '劳动法关于试用期的最新规定解读' }
];

const mockJobs = [
  { id: 1, title: 'Java开发工程师', salary: '15-25K', experience: '3-5年', education: '本科', skill: 'Java', company: '某互联网科技公司', industry: '互联网' },
  { id: 2, title: '前端开发工程师', salary: '12-20K', experience: '1-3年', education: '本科', skill: 'Vue', company: '科技创新公司', industry: '软件' },
  { id: 3, title: 'Python工程师', salary: '18-30K', experience: '3-5年', education: '本科', skill: 'Python', company: '人工智能公司', industry: 'AI' },
  { id: 4, title: '产品经理', salary: '20-35K', experience: '3-5年', education: '本科', skill: '需求分析', company: '电商平台', industry: '电商' },
  { id: 5, title: 'UI设计师', salary: '10-18K', experience: '1-3年', education: '本科', skill: 'Figma', company: '设计工作室', industry: '设计' },
  { id: 6, title: '测试工程师', salary: '12-20K', experience: '1-3年', education: '本科', skill: '自动化', company: '软件公司', industry: '软件' },
  { id: 7, title: '运维工程师', salary: '15-25K', experience: '3-5年', education: '本科', skill: 'Linux', company: '云计算公司', industry: '云计算' },
  { id: 8, title: '数据分析师', salary: '14-22K', experience: '1-3年', education: '硕士', skill: 'SQL', company: '数据服务公司', industry: '大数据' },
];

const jobs = ref([]);

const displayJobs = computed(() => {
  if (jobs.value.length > 0) {
    return jobs.value.slice(0, 8);
  }
  return mockJobs;
});

// 从后端加载职位数据
async function loadJobs() {
  loading.value = true;
  try {
    const response = await api('/api/jobs/search', {
      method: 'POST',
      body: JSON.stringify({ keyword: null })
    });
    if (response && Array.isArray(response) && response.length > 0) {
      jobs.value = response.map(job => ({
        id: job.id,
        title: job.title,
        salary: `${job.salaryMin || 0}-${job.salaryMax || 0}K`,
        experience: job.experienceRequirement || '经验不限',
        education: job.educationRequirement || '学历不限',
        skill: job.skills || '不限',
        company: job.companyName || '未知公司',
        industry: job.industry || '互联网'
      }));
    }
  } catch (error) {
    console.log('使用模拟数据:', error.message);
  } finally {
    loading.value = false;
  }
}

function handleSearch() {
  if (searchKeyword.value.trim()) {
    router.push({ path: '/jobs', query: { keyword: searchKeyword.value } });
  }
}

function selectCategory(cat) {
  router.push({ path: '/jobs', query: { category: cat.name } });
}

function viewJobDetail(job) {
  router.push(`/job/${job.id}`);
}

function goToPublic() {
  router.push('/public');
}

// 滚动动画
let scrollHandler = null;

onMounted(() => {
  // 加载职位数据
  loadJobs();
  
  scrollHandler = () => {
    const sections = document.querySelectorAll('.h-section, .h-category, .h-features, .h-info-section');
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) {
        section.classList.add('is-visible');
      }
    });
  };
  window.addEventListener('scroll', scrollHandler, { passive: true });
  scrollHandler();
});

onUnmounted(() => {
  if (scrollHandler) {
    window.removeEventListener('scroll', scrollHandler);
  }
});
</script>


<style scoped>
/* ===== 页面容器 ===== */
.home-page {
  position: relative;
  min-height: 100vh;
}

/* ===== 丁达尔光束效果 - 左侧射出版 ===== */
.tyndall-beams {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  z-index: 5;
}

.tyndall-beam {
  position: absolute;
  left: -30%;
  height: 120px;
  width: 180%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.25) 0%,
    rgba(255, 255, 255, 0.15) 5%,
    rgba(220, 240, 255, 0.12) 15%,
    rgba(180, 220, 255, 0.1) 30%,
    rgba(150, 200, 255, 0.08) 50%,
    rgba(120, 180, 255, 0.05) 70%,
    rgba(100, 160, 255, 0.02) 85%,
    rgba(255, 255, 255, 0) 100%
  );
  transform-origin: left center;
  filter: blur(20px);
  animation: tyndallSwayHorizontal 6s ease-in-out infinite;
  mix-blend-mode: screen;
}

/* 光束核心 - 柔和的中心 */
.tyndall-beam::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  height: 40%;
  width: 100%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.3) 0%,
    rgba(255, 255, 255, 0.2) 10%,
    rgba(255, 255, 255, 0.12) 30%,
    rgba(255, 255, 255, 0.05) 60%,
    transparent 100%
  );
  filter: blur(12px);
}

.beam-1 {
  top: 5%;
  height: 150px;
  transform: rotate(8deg) skewY(-2deg);
  animation-delay: 0s;
  opacity: 0.5;
}

.beam-2 {
  top: 18%;
  height: 120px;
  transform: rotate(5deg) skewY(-1deg);
  animation-delay: -1.5s;
  opacity: 0.45;
}

.beam-3 {
  top: 32%;
  height: 140px;
  transform: rotate(2deg) skewY(0deg);
  animation-delay: -3s;
  opacity: 0.48;
}

.beam-4 {
  top: 48%;
  height: 100px;
  transform: rotate(-3deg) skewY(1deg);
  animation-delay: -0.8s;
  opacity: 0.4;
}

.beam-5 {
  top: 62%;
  height: 90px;
  transform: rotate(-6deg) skewY(2deg);
  animation-delay: -2.2s;
  opacity: 0.35;
}

@keyframes tyndallSwayHorizontal {
  0%, 100% {
    transform: rotate(var(--beam-rotate, 2deg)) skewY(var(--beam-skew, 0deg)) translateY(0);
    opacity: var(--beam-opacity, 0.45);
    filter: blur(20px);
  }
  25% {
    transform: rotate(calc(var(--beam-rotate, 2deg) + 2deg)) skewY(var(--beam-skew, 0deg)) translateY(10px);
    opacity: calc(var(--beam-opacity, 0.45) + 0.05);
    filter: blur(18px);
  }
  50% {
    transform: rotate(calc(var(--beam-rotate, 2deg) - 1deg)) skewY(var(--beam-skew, 0deg)) translateY(-8px);
    opacity: var(--beam-opacity, 0.45);
    filter: blur(22px);
  }
  75% {
    transform: rotate(calc(var(--beam-rotate, 2deg) + 1deg)) skewY(var(--beam-skew, 0deg)) translateY(5px);
    opacity: calc(var(--beam-opacity, 0.45) - 0.03);
    filter: blur(19px);
  }
}

.beam-1 { --beam-rotate: 8deg; --beam-skew: -2deg; --beam-opacity: 0.5; }
.beam-2 { --beam-rotate: 5deg; --beam-skew: -1deg; --beam-opacity: 0.45; }
.beam-3 { --beam-rotate: 2deg; --beam-skew: 0deg; --beam-opacity: 0.48; }
.beam-4 { --beam-rotate: -3deg; --beam-skew: 1deg; --beam-opacity: 0.4; }
.beam-5 { --beam-rotate: -6deg; --beam-skew: 2deg; --beam-opacity: 0.35; }

/* 烟雾扩散效果 - 左侧版 */
.tyndall-smoke {
  position: absolute;
  top: 10%;
  left: -20%;
  width: 60%;
  height: 80%;
  background: radial-gradient(
    ellipse 60% 80% at 20% 50%,
    rgba(255, 255, 255, 0.15) 0%,
    rgba(220, 240, 255, 0.12) 15%,
    rgba(180, 220, 255, 0.08) 35%,
    rgba(150, 200, 255, 0.05) 55%,
    rgba(120, 180, 255, 0.02) 75%,
    transparent 100%
  );
  filter: blur(50px);
  animation: smokeFloat 10s ease-in-out infinite;
  mix-blend-mode: screen;
}

/* 额外的烟雾层 */
.tyndall-smoke::before {
  content: '';
  position: absolute;
  top: 15%;
  left: 5%;
  width: 80%;
  height: 70%;
  background: radial-gradient(
    ellipse 50% 70% at 15% 50%,
    rgba(255, 255, 255, 0.1) 0%,
    rgba(200, 230, 255, 0.06) 30%,
    rgba(150, 200, 255, 0.03) 60%,
    transparent 100%
  );
  filter: blur(60px);
  animation: smokeFloat2 8s ease-in-out infinite reverse;
}

/* 光源点 - 左侧 */
.tyndall-smoke::after {
  content: '';
  position: absolute;
  top: 30%;
  left: -10%;
  width: 150px;
  height: 150px;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.35) 0%,
    rgba(255, 255, 255, 0.2) 20%,
    rgba(220, 240, 255, 0.1) 50%,
    transparent 70%
  );
  filter: blur(25px);
  animation: lightPulse 4s ease-in-out infinite;
}

@keyframes smokeFloat {
  0%, 100% {
    transform: translateX(0) translateY(0) scale(1);
    opacity: 1;
  }
  33% {
    transform: translateX(40px) translateY(-30px) scale(1.15);
    opacity: 1.1;
  }
  66% {
    transform: translateX(-25px) translateY(20px) scale(0.95);
    opacity: 0.9;
  }
}

@keyframes smokeFloat2 {
  0%, 100% {
    transform: translateX(0) translateY(0) scale(1);
    opacity: 0.8;
  }
  50% {
    transform: translateX(30px) translateY(-15px) scale(1.1);
    opacity: 1;
  }
}

@keyframes lightPulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.9;
  }
  50% {
    transform: scale(1.3);
    opacity: 1;
  }
}

/* ===== Hero Section ===== */
.h-hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: var(--h-space-20) 0 var(--h-space-16);
  overflow: hidden;
  z-index: 10;
}

/* 禁用任何可能的光晕效果 */
.h-hero::before,
.h-hero::after {
  display: none !important;
}

/* 背景由 StarfieldBackground 组件提供 */

.h-hero__particle:nth-child(1) { left: 5%; animation-delay: 0s; }
.h-hero__particle:nth-child(2) { left: 10%; animation-delay: 1s; }
.h-hero__particle:nth-child(3) { left: 15%; animation-delay: 2s; }
.h-hero__particle:nth-child(4) { left: 20%; animation-delay: 0.5s; }
.h-hero__particle:nth-child(5) { left: 25%; animation-delay: 1.5s; }
.h-hero__particle:nth-child(6) { left: 30%; animation-delay: 2.5s; }
.h-hero__particle:nth-child(7) { left: 35%; animation-delay: 0.3s; }
.h-hero__particle:nth-child(8) { left: 40%; animation-delay: 1.3s; }
.h-hero__particle:nth-child(9) { left: 45%; animation-delay: 2.3s; }
.h-hero__particle:nth-child(10) { left: 50%; animation-delay: 0.8s; }
.h-hero__particle:nth-child(11) { left: 55%; animation-delay: 1.8s; }
.h-hero__particle:nth-child(12) { left: 60%; animation-delay: 2.8s; }
.h-hero__particle:nth-child(13) { left: 65%; animation-delay: 0.2s; }
.h-hero__particle:nth-child(14) { left: 70%; animation-delay: 1.2s; }
.h-hero__particle:nth-child(15) { left: 75%; animation-delay: 2.2s; }
.h-hero__particle:nth-child(16) { left: 80%; animation-delay: 0.7s; }
.h-hero__particle:nth-child(17) { left: 85%; animation-delay: 1.7s; }
.h-hero__particle:nth-child(18) { left: 90%; animation-delay: 2.7s; }
.h-hero__particle:nth-child(19) { left: 95%; animation-delay: 0.4s; }
.h-hero__particle:nth-child(20) { left: 98%; animation-delay: 1.4s; }

@keyframes particleFly {
  0% { transform: translateY(100vh) scale(0); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(-100px) scale(1); opacity: 0; }
}

/* 网格背景 - 已禁用 */
.h-hero__grid {
  display: none;
}

.h-hero__content {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--h-space-12);
  align-items: center;
}

@media (min-width: 1024px) {
  .h-hero__content {
    grid-template-columns: 1.3fr 1fr;
  }
}

.h-hero__text {
  color: #FFFFFF;
}

.h-hero__title {
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: var(--h-font-weight-bold);
  line-height: 1.2;
  margin-bottom: var(--h-space-6);
  /* 动态渐变文字效果 */
  background: linear-gradient(90deg, 
    rgba(255, 255, 255, 1) 0%,
    rgba(200, 230, 255, 1) 20%,
    rgba(150, 200, 255, 1) 40%,
    rgba(200, 230, 255, 1) 60%,
    rgba(255, 255, 255, 1) 80%,
    rgba(200, 230, 255, 1) 100%
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: titleGradientFlow 8s ease-in-out infinite;
  text-shadow: 0 0 40px rgba(255, 255, 255, 0.3);
}

@keyframes titleGradientFlow {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.h-hero__title-line {
  display: block;
  opacity: 1;
}

.h-hero__title-highlight {
  display: block;
  /* 高亮部分更强的动态效果 */
  background: linear-gradient(90deg, 
    rgba(255, 255, 255, 1) 0%,
    rgba(180, 220, 255, 1) 15%,
    rgba(120, 180, 255, 1) 30%,
    rgba(180, 220, 255, 1) 50%,
    rgba(255, 255, 255, 1) 70%,
    rgba(180, 220, 255, 1) 85%,
    rgba(255, 255, 255, 1) 100%
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: titleHighlightFlow 6s ease-in-out infinite;
  filter: drop-shadow(0 0 20px rgba(180, 220, 255, 0.6));
}

@keyframes titleHighlightFlow {
  0%, 100% {
    background-position: 0% 50%;
    filter: drop-shadow(0 0 20px rgba(180, 220, 255, 0.6));
  }
  50% {
    background-position: 100% 50%;
    filter: drop-shadow(0 0 30px rgba(180, 220, 255, 0.8));
  }
}

/* 彩虹渐变文字 */
.rainbow-text {
  background: linear-gradient(90deg, 
    #007DFF 0%, 
    #00C4CC 25%, 
    #8B5CF6 50%, 
    #FF6B35 75%, 
    #007DFF 100%
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: rainbowShift 5s linear infinite;
}

@keyframes rainbowShift {
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}

.h-hero__subtitle {
  font-size: var(--h-font-size-xl);
  opacity: 0.85;
  margin-bottom: var(--h-space-8);
}

/* 打字效果 */
.typing-text {
  display: inline-block;
  border-right: 2px solid rgba(255,255,255,0.7);
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  50% { border-color: transparent; }
}

/* 搜索框 */
.h-hero__search-wrapper {
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: var(--h-radius-xl);
  padding: var(--h-space-2);
  max-width: 560px;
  transition: all 0.3s ease;
}

.h-hero__search-wrapper:focus-within {
  background: rgba(255,255,255,0.15);
  border-color: rgba(0,125,255,0.5);
  box-shadow: 0 0 30px rgba(0,125,255,0.2);
}

.h-hero__search-icon {
  width: 24px;
  height: 24px;
  margin: 0 var(--h-space-4);
  border: 2px solid rgba(255,255,255,0.5);
  border-radius: 50%;
  position: relative;
  flex-shrink: 0;
}

.h-hero__search-icon::after {
  content: '';
  position: absolute;
  width: 8px;
  height: 2px;
  background: rgba(255,255,255,0.5);
  bottom: -3px;
  right: -5px;
  transform: rotate(45deg);
}

.h-hero__input {
  flex: 1;
  height: 48px;
  background: transparent;
  border: none;
  color: white;
  font-size: var(--h-font-size-base);
  outline: none;
}

.h-hero__input::placeholder {
  color: rgba(255,255,255,0.5);
}

.h-hero__search-btn {
  position: relative;
  height: 48px;
  padding: 0 var(--h-space-8);
  background: var(--h-primary-gradient);
  color: white;
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-semibold);
  border-radius: var(--h-radius-lg);
  overflow: hidden;
  transition: all 0.3s ease;
}

.h-hero__search-btn:hover {
  transform: scale(1.02);
  box-shadow: 0 0 30px rgba(0,125,255,0.4);
}

/* 按钮光效 */
.btn-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  animation: btnShine 3s ease-in-out infinite;
}

@keyframes btnShine {
  0%, 100% { left: -100%; }
  50% { left: 100%; }
}

/* 脉冲发光 */
.pulse-glow {
  animation: pulseGlow 2s ease-in-out infinite;
}

@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 20px rgba(0,125,255,0.3); }
  50% { box-shadow: 0 0 40px rgba(0,125,255,0.5); }
}

/* 热门标签 */
.h-hero__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--h-space-3);
  margin-top: var(--h-space-6);
}

.h-hero__tag {
  padding: var(--h-space-2) var(--h-space-4);
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: var(--h-radius-full);
  font-size: var(--h-font-size-sm);
  cursor: pointer;
  transition: all 0.3s ease;
}

.h-hero__tag:hover {
  background: rgba(0,125,255,0.3);
  border-color: rgba(0,125,255,0.5);
  transform: translateY(-2px);
}

/* Stats Cards */
.h-hero__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--h-space-4);
}

@media (max-width: 768px) {
  .h-hero__stats {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--h-space-3);
  }
}

.h-stat-card {
  position: relative;
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: var(--h-radius-xl);
  padding: var(--h-space-6);
  text-align: center;
  transition: all 0.3s ease;
  overflow: hidden;
  cursor: pointer;
}

.h-stat-card:hover {
  background: rgba(255,255,255,0.12);
  border-color: rgba(0,125,255,0.4);
}

/* 移除了 .h-stat-card__glow 以消除跟随鼠标的大光圈效果 */

.h-stat-card__icon {
  width: 48px;
  height: 48px;
  margin: 0 auto var(--h-space-3);
  border-radius: var(--h-radius-md);
  position: relative;
}

.h-stat-card__icon--jobs {
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
}

.h-stat-card__icon--jobs::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 24px;
  height: 20px;
  border: 2px solid white;
  border-radius: 3px;
}

.h-stat-card__icon--jobs::after {
  content: '';
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 12px;
  height: 8px;
  border: 2px solid white;
  border-bottom: none;
  border-radius: 6px 6px 0 0;
}

.h-stat-card__icon--company {
  background: linear-gradient(135deg, #6C5CE7 0%, #5B4ED1 100%);
}

.h-stat-card__icon--company::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 22px;
  height: 24px;
  border: 2px solid white;
  border-radius: 3px;
}

.h-stat-card__icon--company::after {
  content: '';
  position: absolute;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 12px;
  background: white;
  border-radius: 3px 3px 0 0;
}

.h-stat-card__icon--rate {
  background: linear-gradient(135deg, #00B894 0%, #00A085 100%);
}

.h-stat-card__icon--rate::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 20px;
  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
  background: white;
}

.h-stat-card__num {
  font-size: var(--h-font-size-3xl);
  font-weight: var(--h-font-weight-bold);
  color: white;
  margin-bottom: var(--h-space-1);
}

.h-stat-card__label {
  font-size: var(--h-font-size-sm);
  color: rgba(255,255,255,0.7);
}

.h-stat-card__ring {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 120%;
  height: 120%;
  border: 1px solid rgba(0,125,255,0.2);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: all 0.5s ease;
}

.h-stat-card:hover .h-stat-card__ring {
  opacity: 1;
  animation: ringPulse 2s ease-out infinite;
}

@keyframes ringPulse {
  0% { transform: translate(-50%, -50%) scale(0.8); opacity: 1; }
  100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
}

/* 滚动提示 */
.h-hero__scroll-hint {
  position: absolute;
  bottom: var(--h-space-8);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--h-space-2);
  color: rgba(255,255,255,0.6);
}

.scroll-text {
  font-size: var(--h-font-size-xs);
  letter-spacing: 2px;
}

.scroll-indicator {
  width: 24px;
  height: 40px;
  border: 2px solid rgba(255,255,255,0.3);
  border-radius: 12px;
  position: relative;
}

.scroll-dot {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 8px;
  background: rgba(255,255,255,0.6);
  border-radius: 2px;
  animation: scrollDot 2s ease-in-out infinite;
}

@keyframes scrollDot {
  0%, 100% { top: 8px; opacity: 1; }
  50% { top: 24px; opacity: 0.3; }
}


/* ===== Category Section ===== */

/* 内容过渡区域 - 隐藏 */
.content-transition {
  display: none;
}

/* 内容区域容器 - 确保在背景之上 */
.shell {
  position: relative;
  z-index: 10;
}

/* 移除分类区域的过渡渐变，让背景无缝延伸 */
.h-category::before {
  display: none;
}

.h-category {
  position: relative;
  padding: var(--h-space-16) 0;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.h-category.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.h-category__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--h-space-4);
}

@media (min-width: 768px) {
  .h-category__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1024px) {
  .h-category__grid {
    grid-template-columns: repeat(5, 1fr);
  }
}

.h-category__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--h-space-3);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: var(--h-radius-lg);
  padding: var(--h-space-5);
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.h-category__item:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(0,125,255,0.4);
  box-shadow: 0 10px 40px rgba(0,125,255,0.2);
  transform: translateY(-4px);
}

.h-category__icon {
  width: 40px;
  height: 40px;
  border-radius: var(--h-radius-md);
  background: var(--h-primary-gradient);
  flex-shrink: 0;
}

.h-category__content {
  flex: 1;
  min-width: 0;
}

.h-category__title {
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-semibold);
  color: #FFFFFF;
  margin-bottom: var(--h-space-2);
  letter-spacing: 0.3px;
}

.h-category__subs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--h-space-2);
  font-size: var(--h-font-size-xs);
}

.h-category__subs span {
  color: rgba(255, 255, 255, 0.65);
  padding: 2px 6px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  transition: all 0.2s ease;
}

.h-category__subs span:hover {
  color: rgba(255, 255, 255, 0.9);
  background: rgba(255, 255, 255, 0.1);
}

.h-category__arrow {
  color: var(--h-primary);
  font-size: var(--h-font-size-lg);
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.3s ease;
}

.h-category__item:hover .h-category__arrow {
  opacity: 1;
  transform: translateX(0);
}

.h-category__shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
  transition: left 0.5s ease;
}

.h-category__item:hover .h-category__shine {
  left: 150%;
}

/* ===== Section Header ===== */
.h-section {
  padding: var(--h-space-12) 0;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.h-section.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.h-section__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--h-space-8);
}

.h-section__title {
  display: flex;
  align-items: center;
  gap: var(--h-space-3);
  font-size: var(--h-font-size-2xl);
  font-weight: var(--h-font-weight-bold);
  color: #FFFFFF !important;
}

.h-section__title * {
  color: inherit !important;
}

.h-section__icon {
  width: 32px;
  height: 32px;
  border-radius: var(--h-radius-md);
  position: relative;
}

.h-section__icon--hot {
  background: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%);
}

.h-section__icon--hot::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 18px;
  background: white;
  clip-path: polygon(50% 0%, 100% 35%, 80% 100%, 50% 75%, 20% 100%, 0% 35%);
}

.h-section__icon--category {
  background: linear-gradient(135deg, #6C5CE7 0%, #5B4ED1 100%);
}

.h-section__icon--category::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 16px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2px;
}

.h-section__icon--star {
  background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
}

.h-section__icon--star::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 16px;
  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
  background: white;
}

.h-section__badge {
  padding: var(--h-space-1) var(--h-space-2);
  background: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%);
  color: white;
  font-size: 10px;
  font-weight: var(--h-font-weight-bold);
  border-radius: var(--h-radius-sm);
  margin-left: var(--h-space-2);
}

.pulse-badge {
  animation: pulseBadge 2s ease-in-out infinite;
}

@keyframes pulseBadge {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.h-section__tabs {
  display: flex;
  gap: var(--h-space-2);
  background: var(--h-bg-tertiary);
  padding: var(--h-space-1);
  border-radius: var(--h-radius-full);
}

.h-tab {
  padding: var(--h-space-2) var(--h-space-5);
  font-size: var(--h-font-size-sm);
  color: var(--h-text-secondary);
  border-radius: var(--h-radius-full);
  transition: all 0.3s ease;
}

.h-tab:hover {
  color: var(--h-primary);
}

.h-tab.active {
  background: var(--h-primary);
  color: white;
  box-shadow: 0 4px 15px rgba(0,125,255,0.3);
}

/* ===== Job Grid ===== */
.h-job-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: var(--h-space-5);
}

@media (min-width: 640px) {
  .h-job-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .h-job-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* ===== Job Card ===== */
.h-job-card {
  position: relative;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: var(--h-radius-lg);
  padding: var(--h-space-5);
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.h-job-card:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(0,125,255,0.4);
  box-shadow: 0 15px 40px rgba(0,125,255,0.2);
  transform: translateY(-6px);
}

.h-job-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--h-space-3);
}

.h-job-card__title {
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-semibold);
  color: #FFFFFF;
  flex: 1;
  margin-right: var(--h-space-2);
  transition: color 0.3s ease;
}

.h-job-card:hover .h-job-card__title {
  color: #00C4CC;
}

.h-job-card__salary {
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-bold);
  color: #FF6B35;
  white-space: nowrap;
}

.h-job-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--h-space-2);
  margin-bottom: var(--h-space-4);
}

.h-job-card__tag {
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.7);
  font-size: var(--h-font-size-xs);
  border-radius: var(--h-radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.2s ease;
}

.h-job-card:hover .h-job-card__tag {
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.85);
}

.h-job-card__company {
  display: flex;
  align-items: center;
  gap: var(--h-space-3);
  padding-top: var(--h-space-4);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.h-job-card__logo {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--h-primary-gradient);
  color: white;
  font-weight: var(--h-font-weight-bold);
  border-radius: var(--h-radius-sm);
  font-size: var(--h-font-size-lg);
}

.h-job-card__company-name {
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  color: #FFFFFF;
  margin-bottom: 2px;
}

.h-job-card__industry {
  font-size: var(--h-font-size-xs);
  color: rgba(255, 255, 255, 0.55);
}

.h-job-card__shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
  transition: left 0.6s ease;
}

.h-job-card:hover .h-job-card__shine {
  left: 150%;
}

/* ===== More Button ===== */
.h-section__more {
  text-align: center;
  margin-top: var(--h-space-10);
}

.h-more-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--h-space-2);
  padding: var(--h-space-3) var(--h-space-8);
  background: transparent;
  border: 2px solid var(--h-primary);
  color: var(--h-primary);
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-medium);
  border-radius: var(--h-radius-full);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.h-more-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 100%;
  background: var(--h-primary);
  transition: width 0.3s ease;
  z-index: -1;
}

.h-more-btn:hover {
  color: white;
}

.h-more-btn:hover::before {
  width: 100%;
}

.btn-arrow {
  transition: transform 0.3s ease;
}

.h-more-btn:hover .btn-arrow {
  transform: translateX(5px);
}

/* ===== Features Section ===== */
.h-features {
  padding: var(--h-space-16) 0;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.h-features.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.h-features__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--h-space-6);
}

@media (min-width: 1024px) {
  .h-features__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.h-feature-card {
  position: relative;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: var(--h-radius-xl);
  padding: var(--h-space-8) var(--h-space-6);
  text-align: center;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.h-feature-card:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(0,125,255,0.4);
  box-shadow: 0 20px 50px rgba(0,125,255,0.2);
  transform: translateY(-8px);
}

.h-feature-card__icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--h-space-5);
  border-radius: var(--h-radius-lg);
  background: var(--h-primary-gradient);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.h-feature-card__icon-glow {
  position: absolute;
  inset: -10px;
  background: var(--h-primary);
  border-radius: inherit;
  filter: blur(20px);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.h-feature-card:hover .h-feature-card__icon-glow {
  opacity: 0.3;
}

.h-feature-card__title {
  font-size: var(--h-font-size-lg);
  font-weight: var(--h-font-weight-semibold);
  color: #FFFFFF;
  margin-bottom: var(--h-space-3);
}

.h-feature-card__desc {
  font-size: var(--h-font-size-sm);
  color: rgba(255, 255, 255, 0.65);
  line-height: var(--h-line-height-relaxed);
}

.h-feature-card__number {
  position: absolute;
  top: var(--h-space-4);
  right: var(--h-space-4);
  font-size: var(--h-font-size-4xl);
  font-weight: var(--h-font-weight-bold);
  color: var(--h-bg-tertiary);
  line-height: 1;
}

/* ===== Info Section ===== */
.h-info-section {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--h-space-6);
  padding: var(--h-space-12) 0 var(--h-space-20);
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.h-info-section.is-visible {
  opacity: 1;
  transform: translateY(0);
}

@media (min-width: 768px) {
  .h-info-section {
    grid-template-columns: repeat(2, 1fr);
  }
}

.h-info-card {
  background: linear-gradient(135deg, rgba(74, 144, 226, 0.15) 0%, rgba(108, 92, 231, 0.15) 100%);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--h-radius-xl);
  padding: var(--h-space-6);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  box-shadow: 0 8px 32px rgba(0, 125, 255, 0.1);
}

.h-info-card:hover {
  border-color: rgba(0,125,255,0.4);
  box-shadow: 0 12px 48px rgba(0, 125, 255, 0.2);
  transform: translateY(-2px);
}

.h-info-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--h-space-5);
  padding-bottom: var(--h-space-4);
  border-bottom: 1px solid var(--h-border-light);
}

.h-info-card__header h3 {
  display: flex;
  align-items: center;
  gap: var(--h-space-2);
  font-size: var(--h-font-size-lg);
  font-weight: var(--h-font-weight-semibold);
  color: #FFFFFF;
}

.h-info-icon {
  width: 24px;
  height: 24px;
  border-radius: var(--h-radius-sm);
  position: relative;
}

.h-info-icon--calendar {
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
}

.h-info-icon--calendar::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 14px;
  border: 2px solid white;
  border-radius: 2px;
}

.h-info-icon--news {
  background: linear-gradient(135deg, #6C5CE7 0%, #5B4ED1 100%);
}

.h-info-icon--news::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 14px;
  border: 2px solid white;
  border-radius: 2px;
}

.h-info-card__more {
  font-size: var(--h-font-size-sm);
  color: rgba(255, 255, 255, 0.7);
  transition: color 0.3s ease;
}

.h-info-card__more:hover {
  color: #FFFFFF;
}

.h-info-card__list {
  display: flex;
  flex-direction: column;
  gap: var(--h-space-1);
}

.h-info-card__list li {
  display: flex;
  align-items: center;
  gap: var(--h-space-3);
  padding: var(--h-space-3);
  border-radius: var(--h-radius-md);
  cursor: pointer;
  transition: all 0.3s ease;
}

.h-info-card__list li:hover {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.h-info-card__list li:hover .h-info-card__arrow {
  opacity: 1;
  transform: translateX(0);
}

.h-info-card__date {
  font-size: var(--h-font-size-sm);
  color: #FFFFFF;
  font-weight: var(--h-font-weight-medium);
  min-width: 50px;
}

.h-info-card__text {
  font-size: var(--h-font-size-sm);
  color: rgba(255, 255, 255, 0.9);
  flex: 1;
}

.h-info-card__arrow {
  color: rgba(255, 255, 255, 0.8);
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.3s ease;
}

.h-info-card__badge {
  padding: var(--h-space-1) var(--h-space-2);
  font-size: 11px;
  font-weight: var(--h-font-weight-medium);
  border-radius: var(--h-radius-sm);
  min-width: 40px;
  text-align: center;
}

.h-info-card__badge--primary {
  background: linear-gradient(135deg, rgba(0, 125, 255, 0.3) 0%, rgba(74, 144, 226, 0.3) 100%);
  color: #FFFFFF;
  border: 1px solid rgba(0, 125, 255, 0.3);
}

.h-info-card__badge--warning {
  background: linear-gradient(135deg, rgba(255, 107, 53, 0.3) 0%, rgba(255, 140, 80, 0.3) 100%);
  color: #FFFFFF;
  border: 1px solid rgba(255, 107, 53, 0.3);
}

.h-info-card__badge--success {
  background: linear-gradient(135deg, rgba(0, 181, 120, 0.3) 0%, rgba(0, 200, 140, 0.3) 100%);
  color: #FFFFFF;
  border: 1px solid rgba(0, 181, 120, 0.3);
}

/* Glass Card Effect */
.glass-card {
  background: var(--h-glass-bg);
  backdrop-filter: var(--h-glass-blur);
  -webkit-backdrop-filter: var(--h-glass-blur);
  border: var(--h-glass-border);
}

/* Glow Card Effect */
.glow-card {
  position: relative;
}

.glow-card::before {
  content: '';
  position: absolute;
  inset: -1px;
  background: linear-gradient(45deg, transparent, rgba(0,125,255,0.1), transparent);
  border-radius: inherit;
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: -1;
}

.glow-card:hover::before {
  opacity: 1;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .h-hero {
    padding: var(--h-space-16) 0 var(--h-space-12);
    min-height: auto;
  }
  
  .h-hero__title {
    font-size: 2rem;
  }
  
  .h-hero__scroll-hint {
    display: none;
  }
  
  .h-stat-card {
    padding: var(--h-space-4);
  }
  
  .h-stat-card__num {
    font-size: var(--h-font-size-xl);
  }
}
</style>
