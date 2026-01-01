<template>
  <div class="job-detail-page">
    <div class="shell">
      <!-- 职位主信息卡片 -->
      <div class="job-header-card">
        <div class="job-primary-info">
          <div class="job-title-section">
            <h1 class="job-title">{{ job.title }}</h1>
            <span class="job-salary">{{ job.salary }}</span>
          </div>
          <div class="job-tags">
            <span class="tag">{{ job.location }}</span>
            <span class="tag">{{ job.experience }}</span>
            <span class="tag">{{ job.education }}</span>
          </div>
        </div>
        <div class="job-actions">
          <button class="btn-favorite" @click="toggleFavorite">
            <span>{{ isFavorite ? '★' : '☆' }}</span> 收藏
          </button>
          <button class="btn-communicate" @click="openCommunicateDialog">
            立即沟通
          </button>
        </div>
      </div>

      <!-- 公司信息卡片 -->
      <div class="company-card">
        <div class="company-header">
          <div class="company-logo">
            <img v-if="job.companyLogo" :src="job.companyLogo" :alt="job.company" />
            <span v-else class="logo-placeholder">{{ job.company?.substring(0, 2) }}</span>
          </div>
          <div class="company-info">
            <h2 class="company-name">{{ job.company }}</h2>
            <div class="company-meta">
              <span class="tag-sm">{{ job.industry }}</span>
              <span class="tag-sm">{{ job.companySize }}</span>
              <span class="tag-sm">{{ job.financing || '未融资' }}</span>
            </div>
          </div>
        </div>
        <div class="hr-section" v-if="job.hr">
          <div class="hr-avatar">
            <img v-if="job.hr.avatar" :src="job.hr.avatar" :alt="job.hr.name" />
            <span v-else>HR</span>
          </div>
          <div class="hr-info">
            <div class="hr-name">{{ job.hr.name }}</div>
            <div class="hr-position">{{ job.hr.position || '招聘负责人' }}</div>
          </div>
          <span class="hr-status" :class="{ active: job.hr.online }">
            {{ job.hr.online ? '在线' : '离线' }}
          </span>
        </div>
      </div>

      <!-- 职位详情内容 -->
      <div class="job-content-card">
        <section class="content-section">
          <h3 class="section-title">职位描述</h3>
          <div class="section-content">
            <p v-if="job.description">{{ job.description }}</p>
            <p v-else>暂无详细描述</p>
          </div>
        </section>

        <section class="content-section" v-if="job.requirements">
          <h3 class="section-title">任职要求</h3>
          <div class="section-content">
            <ul>
              <li v-for="(req, index) in job.requirements" :key="index">{{ req }}</li>
            </ul>
          </div>
        </section>

        <section class="content-section" v-if="job.benefits">
          <h3 class="section-title">职位福利</h3>
          <div class="section-content">
            <div class="benefits-tags">
              <span class="benefit-tag" v-for="(benefit, index) in job.benefits" :key="index">
                {{ benefit }}
              </span>
            </div>
          </div>
        </section>

        <section class="content-section" v-if="job.address">
          <h3 class="section-title">工作地址</h3>
          <div class="section-content">
            <p>{{ job.address }}</p>
          </div>
        </section>
      </div>
    </div>

    <!-- 立即沟通弹窗 -->
    <div class="modal-overlay" v-if="showCommunicateDialog" @click="closeCommunicateDialog">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>发送求职意向</h3>
          <button class="btn-close" @click="closeCommunicateDialog">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>应聘职位</label>
            <input type="text" :value="job.title" disabled />
          </div>
          <div class="form-group">
            <label>自我介绍 <span class="required">*</span></label>
            <textarea 
              v-model="applicationForm.introduction" 
              placeholder="简单介绍一下自己，让HR更了解你..."
              rows="5"
            ></textarea>
          </div>
          <div class="form-group">
            <label>期望薪资</label>
            <select v-model="applicationForm.expectedSalary">
              <option value="">面议</option>
              <option value="3-5K">3-5K</option>
              <option value="5-10K">5-10K</option>
              <option value="10-15K">10-15K</option>
              <option value="15-25K">15-25K</option>
              <option value="25-50K">25-50K</option>
              <option value="50K以上">50K以上</option>
            </select>
          </div>
          <div class="form-group">
            <label>到岗时间</label>
            <select v-model="applicationForm.availableTime">
              <option value="随时">随时到岗</option>
              <option value="1周内">1周内</option>
              <option value="2周内">2周内</option>
              <option value="1个月内">1个月内</option>
              <option value="面议">面议</option>
            </select>
          </div>
          <div class="form-group">
            <label>附加说明</label>
            <textarea 
              v-model="applicationForm.additionalNotes" 
              placeholder="其他想要补充的信息（选填）"
              rows="3"
            ></textarea>
          </div>
          <p v-if="submitMessage" :class="['submit-message', submitStatus]">
            {{ submitMessage }}
          </p>
        </div>
        <div class="modal-footer">
          <button class="btn-cancel" @click="closeCommunicateDialog">取消</button>
          <button class="btn-submit" @click="submitApplication" :disabled="submitting">
            {{ submitting ? '发送中...' : '发送意向' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '../components/api';

const route = useRoute();
const router = useRouter();

const job = ref({
  id: null,
  title: '',
  salary: '',
  location: '',
  experience: '',
  education: '',
  description: '',
  company: '',
  industry: '',
  companySize: '',
  financing: '',
  companyLogo: '',
  requirements: [],
  benefits: [],
  address: '',
  hr: null
});

const isFavorite = ref(false);
const showCommunicateDialog = ref(false);
const submitting = ref(false);
const submitMessage = ref('');
const submitStatus = ref('');

const applicationForm = ref({
  introduction: '',
  expectedSalary: '',
  availableTime: '随时',
  additionalNotes: ''
});

// 模拟职位详情数据（作为后备）
const mockJobDetails = {
  1: {
    id: 1,
    title: 'Java高级开发工程师',
    salary: '15-25K',
    location: '天津·河西区',
    experience: '3-5年',
    education: '本科',
    description: '负责公司核心业务系统的后端开发工作，参与系统架构设计，保证系统的稳定性和高可用性。与产品、前端团队紧密配合，推动项目按时交付。',
    company: '某互联网科技公司',
    industry: '互联网',
    companySize: '500-1000人',
    financing: 'C轮',
    companyLogo: '',
    requirements: [
      '3年以上Java开发经验，熟悉Spring、SpringBoot、MyBatis等主流框架',
      '熟悉MySQL、Redis等数据库，有SQL优化经验',
      '了解分布式系统设计，熟悉微服务架构',
      '有良好的代码规范和文档习惯',
      '具备良好的沟通能力和团队协作精神'
    ],
    benefits: ['五险一金', '带薪年假', '弹性工作', '定期体检', '节日福利', '员工旅游'],
    address: '天津市河西区友谊路30号天津国际经济贸易中心A座',
    hr: { 
      name: '张经理', 
      position: 'HRBP',
      online: true, 
      avatar: '' 
    }
  },
  2: {
    id: 2,
    title: '前端开发工程师',
    salary: '12-20K',
    location: '天津·南开区',
    experience: '1-3年',
    education: '本科',
    description: '负责公司Web前端产品的开发与维护，与UI设计师、后端工程师协作，实现优秀的用户体验。',
    company: '科技创新公司',
    industry: '互联网',
    companySize: '100-500人',
    financing: 'B轮',
    companyLogo: '',
    requirements: [
      '熟练掌握HTML5、CSS3、JavaScript（ES6+）',
      '熟悉Vue3或React框架，有实际项目经验',
      '了解前端工程化、模块化开发',
      '有良好的代码习惯和审美能力',
      '有移动端H5开发经验者优先'
    ],
    benefits: ['五险一金', '餐补', '交通补助', '团建活动', '技术培训'],
    address: '天津市南开区华苑产业区工华道壹号D座',
    hr: { 
      name: '李HR', 
      position: '招聘专员',
      online: false, 
      avatar: '' 
    }
  }
};

async function loadJobDetail() {
  const jobId = route.params.id;
  
  try {
    // 从后端API获取职位详情
    const response = await api(`/api/jobs/${jobId}`);
    
    if (response && response.id) {
      // 转换后端数据格式
      job.value = {
        id: response.id,
        title: response.title || '职位名称',
        salary: response.salaryMin && response.salaryMax 
          ? `${response.salaryMin}-${response.salaryMax}K` 
          : '面议',
        location: response.location || '未知',
        experience: '经验不限',
        education: '学历不限',
        description: response.description || '暂无职位描述',
        company: response.companyName || '公司名称',
        industry: response.industry || '互联网',
        companySize: '100-500人',
        financing: '未融资',
        companyLogo: '',
        requirements: [],
        benefits: ['五险一金'],
        address: response.companyAddress || '',
        hr: { name: 'HR', position: '招聘负责人', online: true }
      };
    } else {
      // 如果API返回空，使用模拟数据
      useMockData(jobId);
    }
  } catch (error) {
    console.error('获取职位详情失败:', error);
    // API调用失败时使用模拟数据
    useMockData(jobId);
  }
  
  // 检查是否已收藏
  checkFavoriteStatus();
}

function useMockData(jobId) {
  if (mockJobDetails[jobId]) {
    job.value = mockJobDetails[jobId];
  } else {
    // 如果没有找到，使用默认数据
    job.value = {
      id: jobId,
      title: '职位名称',
      salary: '面议',
      location: '天津',
      experience: '不限',
      education: '不限',
      description: '暂无职位描述',
      company: '公司名称',
      industry: '互联网',
      companySize: '未知',
      financing: '未融资',
      companyLogo: '',
      requirements: [],
      benefits: [],
      address: '',
      hr: null
    };
  }
}

function checkFavoriteStatus() {
  const auth = JSON.parse(localStorage.getItem('auth') || '{}');
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  
  isFavorite.value = favorites.some(fav => 
    fav.jobId === job.value.id && fav.username === auth.username
  );
}

function toggleFavorite() {
  const auth = JSON.parse(localStorage.getItem('auth') || '{}');
  
  // 检查登录状态
  if (!auth.username) {
    router.push('/login');
    return;
  }
  
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  const favoriteIndex = favorites.findIndex(fav => 
    fav.jobId === job.value.id && fav.username === auth.username
  );
  
  if (favoriteIndex > -1) {
    // 取消收藏
    favorites.splice(favoriteIndex, 1);
    isFavorite.value = false;
  } else {
    // 添加收藏
    const favoriteRecord = {
      id: Date.now(),
      jobId: job.value.id,
      jobTitle: job.value.title,
      companyName: job.value.company,
      salary: job.value.salary,
      location: job.value.location,
      experience: job.value.experience,
      education: job.value.education,
      industry: job.value.industry,
      companySize: job.value.companySize,
      username: auth.username,
      favoriteAt: new Date().toISOString()
    };
    favorites.unshift(favoriteRecord);
    isFavorite.value = true;
  }
  
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

function openCommunicateDialog() {
  // 检查登录状态
  const auth = localStorage.getItem('auth');
  if (!auth) {
    router.push('/login');
    return;
  }

  const authData = JSON.parse(auth);
  // 检查是否是求职者
  if (authData.role !== 'job-seeker') {
    alert('只有求职者才能发送求职意向');
    return;
  }

  showCommunicateDialog.value = true;
  // 重置表单
  applicationForm.value = {
    introduction: '',
    expectedSalary: '',
    availableTime: '随时',
    additionalNotes: ''
  };
  submitMessage.value = '';
}

function closeCommunicateDialog() {
  showCommunicateDialog.value = false;
}

async function submitApplication() {
  if (!applicationForm.value.introduction.trim()) {
    submitMessage.value = '请填写自我介绍';
    submitStatus.value = 'error';
    return;
  }

  submitting.value = true;
  submitMessage.value = '';

  try {
    // 实际项目中这里应该调用API提交申请
    // const response = await api('/api/applications/submit', {
    //   method: 'POST',
    //   body: JSON.stringify({
    //     jobId: job.value.id,
    //     ...applicationForm.value
    //   })
    // });

    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 保存投递记录到 localStorage
    const auth = JSON.parse(localStorage.getItem('auth') || '{}');
    const applicationRecord = {
      id: Date.now(),
      jobId: job.value.id,
      jobTitle: job.value.title,
      companyName: job.value.company,
      salary: job.value.salary,
      location: job.value.location,
      status: 'SUBMITTED',
      appliedAt: new Date().toISOString(),
      username: auth.username,
      introduction: applicationForm.value.introduction,
      expectedSalary: applicationForm.value.expectedSalary,
      availableTime: applicationForm.value.availableTime,
      additionalNotes: applicationForm.value.additionalNotes
    };

    // 获取现有的投递记录
    const existingApplications = JSON.parse(localStorage.getItem('applications') || '[]');
    
    // 检查是否已经投递过这个职位
    const alreadyApplied = existingApplications.some(app => 
      app.jobId === job.value.id && app.username === auth.username
    );

    if (!alreadyApplied) {
      // 添加新的投递记录
      existingApplications.unshift(applicationRecord);
      localStorage.setItem('applications', JSON.stringify(existingApplications));
    }
    
    submitMessage.value = '求职意向发送成功！HR会尽快联系您';
    submitStatus.value = 'success';

    setTimeout(() => {
      closeCommunicateDialog();
    }, 2000);
  } catch (error) {
    console.error('提交失败:', error);
    submitMessage.value = '发送失败，请稍后重试';
    submitStatus.value = 'error';
  } finally {
    submitting.value = false;
  }
}

onMounted(() => {
  loadJobDetail();
});
</script>

<style scoped>
.job-detail-page {
  background: transparent;
  min-height: 100vh;
  padding: 20px 0 60px;
  position: relative;
}

/* 职位头部卡片 */
.job-header-card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 30px;
  margin-bottom: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  border: 1px solid rgba(100, 180, 255, 0.15);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  transition: all 0.3s ease;
}

.job-header-card:hover {
  border-color: rgba(100, 180, 255, 0.25);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), 0 0 50px rgba(0,125,255,0.15);
}

.job-primary-info {
  flex: 1;
}

.job-title-section {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 16px;
}

.job-title {
  font-size: 28px;
  font-weight: 600;
  margin: 0;
  color: rgba(220, 230, 255, 0.95);
}

.job-salary {
  font-size: 24px;
  font-weight: 600;
  color: #f59e0b;
}

.job-tags {
  display: flex;
  gap: 12px;
}

.tag {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(100, 150, 255, 0.15);
  border-radius: 6px;
  font-size: 14px;
  color: rgba(180, 210, 255, 0.85);
}

.job-actions {
  display: flex;
  gap: 12px;
}

.btn-favorite {
  padding: 12px 24px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(100, 180, 255, 0.2);
  border-radius: 10px;
  font-size: 15px;
  color: rgba(180, 210, 255, 0.8);
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-favorite:hover {
  border-color: rgba(100, 180, 255, 0.4);
  background: rgba(100, 150, 255, 0.15);
  color: #60a5fa;
}

.btn-communicate {
  padding: 12px 32px;
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.btn-communicate::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s ease;
}

.btn-communicate:hover::before {
  left: 100%;
}

.btn-communicate:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 125, 255, 0.4);
}

/* 公司信息卡片 */
.company-card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 24px 30px;
  margin-bottom: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  border: 1px solid rgba(100, 180, 255, 0.15);
  transition: all 0.3s ease;
}

.company-card:hover {
  border-color: rgba(100, 180, 255, 0.25);
}

.company-header {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
}

.company-logo {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  border: 1px solid rgba(100, 180, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 15px rgba(0,125,255,0.3);
}

.company-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.logo-placeholder {
  font-size: 20px;
  font-weight: 600;
  color: #fff;
}

.company-info {
  flex: 1;
}

.company-name {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 10px;
  color: rgba(220, 230, 255, 0.95);
}

.company-meta {
  display: flex;
  gap: 8px;
}

.tag-sm {
  font-size: 13px;
  padding: 4px 12px;
  background: rgba(100, 150, 255, 0.15);
  border-radius: 6px;
  color: rgba(180, 210, 255, 0.8);
}

.hr-section {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: rgba(100, 150, 255, 0.1);
  border-radius: 12px;
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.hr-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0,125,255,0.3);
}

.hr-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hr-info {
  flex: 1;
}

.hr-name {
  font-size: 15px;
  font-weight: 500;
  margin-bottom: 4px;
  color: rgba(220, 230, 255, 0.95);
}

.hr-position {
  font-size: 13px;
  color: rgba(180, 210, 255, 0.6);
}

.hr-status {
  font-size: 13px;
  color: rgba(180, 210, 255, 0.6);
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
}

.hr-status.active {
  color: #22c55e;
  background: rgba(34, 197, 94, 0.15);
  box-shadow: 0 0 10px rgba(34, 197, 94, 0.2);
}

/* 职位内容卡片 */
.job-content-card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  border: 1px solid rgba(100, 180, 255, 0.15);
  transition: all 0.3s ease;
}

.job-content-card:hover {
  border-color: rgba(100, 180, 255, 0.25);
}

.content-section {
  margin-bottom: 32px;
}

.content-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 16px;
  color: rgba(220, 230, 255, 0.95);
  padding-left: 12px;
  border-left: 3px solid #00C4CC;
}

.section-content {
  padding-left: 12px;
  font-size: 15px;
  line-height: 1.8;
  color: rgba(180, 210, 255, 0.75);
}

.section-content ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.section-content li {
  padding: 8px 0;
  position: relative;
  padding-left: 20px;
}

.section-content li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #00C4CC;
  font-weight: bold;
}

.benefits-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.benefit-tag {
  padding: 8px 16px;
  background: rgba(0, 196, 204, 0.15);
  border: 1px solid rgba(0, 196, 204, 0.3);
  border-radius: 8px;
  font-size: 14px;
  color: #00C4CC;
  transition: all 0.3s ease;
}

.benefit-tag:hover {
  background: rgba(0, 196, 204, 0.25);
  transform: translateY(-2px);
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  backdrop-filter: blur(8px);
}

.modal-content {
  background: rgba(20, 25, 45, 0.98);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border-radius: 20px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 60px rgba(0,125,255,0.15);
  border: 1px solid rgba(100, 180, 255, 0.2);
}

.modal-header {
  padding: 20px 24px;
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: rgba(220, 230, 255, 0.95);
}

.btn-close {
  width: 32px;
  height: 32px;
  border: none;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  font-size: 24px;
  color: rgba(180, 210, 255, 0.7);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  line-height: 1;
}

.btn-close:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.modal-body {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
  color: rgba(220, 230, 255, 0.9);
}

.required {
  color: #f87171;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid rgba(100, 180, 255, 0.2);
  border-radius: 10px;
  font-size: 14px;
  transition: all 0.3s ease;
  font-family: inherit;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(220, 230, 255, 0.95);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: rgba(180, 210, 255, 0.4);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: rgba(100, 180, 255, 0.5);
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 0 20px rgba(0,125,255,0.15);
}

.form-group input:disabled {
  background: rgba(255, 255, 255, 0.03);
  color: rgba(180, 210, 255, 0.5);
  cursor: not-allowed;
}

.form-group select {
  cursor: pointer;
}

.form-group select option {
  background: #1a1f35;
  color: rgba(220, 230, 255, 0.95);
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.submit-message {
  margin-top: 16px;
  padding: 12px;
  border-radius: 10px;
  font-size: 14px;
  text-align: center;
}

.submit-message.success {
  background: rgba(34, 197, 94, 0.15);
  color: #22c55e;
  border: 1px solid rgba(34, 197, 94, 0.3);
}

.submit-message.error {
  background: rgba(248, 113, 113, 0.15);
  color: #f87171;
  border: 1px solid rgba(248, 113, 113, 0.3);
}

.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid rgba(100, 180, 255, 0.1);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn-cancel,
.btn-submit {
  padding: 10px 24px;
  border-radius: 10px;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.btn-cancel {
  background: rgba(255, 255, 255, 0.08);
  color: rgba(180, 210, 255, 0.8);
  border: 1px solid rgba(100, 180, 255, 0.2);
}

.btn-cancel:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

.btn-submit {
  background: linear-gradient(135deg, #007DFF 0%, #00C4CC 100%);
  color: #fff;
  position: relative;
  overflow: hidden;
}

.btn-submit::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s ease;
}

.btn-submit:hover:not(:disabled)::before {
  left: 100%;
}

.btn-submit:hover:not(:disabled) {
  box-shadow: 0 6px 20px rgba(0, 125, 255, 0.4);
  transform: translateY(-1px);
}

.btn-submit:disabled {
  background: rgba(100, 150, 255, 0.2);
  color: rgba(180, 210, 255, 0.4);
  cursor: not-allowed;
}

/* 响应式 */
@media (max-width: 768px) {
  .job-header-card {
    flex-direction: column;
    gap: 20px;
  }
  
  .job-actions {
    width: 100%;
  }
  
  .btn-favorite,
  .btn-communicate {
    flex: 1;
  }
}
</style>

