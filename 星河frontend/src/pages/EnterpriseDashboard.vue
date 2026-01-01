<template>
  <div class="enterprise-dashboard">
    <div class="shell">
      <!-- 企业信息头部 -->
      <header class="enterprise-header">
        <div class="company-profile">
          <div class="company-avatar">
            <img v-if="companyInfo.logo" :src="companyInfo.logo" alt="公司Logo" />
            <span v-else class="avatar-placeholder">{{ companyInfo.name?.substring(0, 2) || '企业' }}</span>
          </div>
          <div class="company-meta">
            <h1>{{ companyInfo.name || '企业名称' }}</h1>
            <div class="company-tags">
              <span class="tag">{{ companyInfo.industry || '互联网' }}</span>
              <span class="tag">{{ companyInfo.scale || '100-500人' }}</span>
              <span class="tag">{{ companyInfo.financing || '未融资' }}</span>
            </div>
          </div>
        </div>
        <button class="btn-edit-profile" @click="activeTab = 'profile'">编辑企业信息</button>
      </header>

      <!-- 数据统计卡片 -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon" style="background: #e6f7ff;">职</div>
          <div class="stat-content">
            <div class="stat-number">{{ companyJobs.length }}</div>
            <div class="stat-label">在线职位</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: #fff7e6;">简</div>
          <div class="stat-content">
            <div class="stat-number">{{ applicationsTable.length }}</div>
            <div class="stat-label">收到简历</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: #f6ffed;">面</div>
          <div class="stat-content">
            <div class="stat-number">{{ interviewCount }}</div>
            <div class="stat-label">面试中</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: #fff0f6;">藏</div>
          <div class="stat-content">
            <div class="stat-number">{{ talentFavorites.length }}</div>
            <div class="stat-label">收藏人才</div>
          </div>
        </div>
      </div>

      <!-- 主功能区 -->
      <div class="main-content">
        <div class="tabs-nav">
          <button :class="{ active: activeTab === 'candidates' }" @click="activeTab = 'candidates'">
            <i class="icon">简</i>收到的求职意向
          </button>
          <button :class="{ active: activeTab === 'jobs' }" @click="activeTab = 'jobs'">
            <i class="icon">职</i>招聘职位管理
          </button>
          <button :class="{ active: activeTab === 'publish' }" @click="activeTab = 'publish'">
            <i class="icon">+</i>快速发布职位
          </button>
          <button :class="{ active: activeTab === 'talents' }" @click="activeTab = 'talents'">
            <i class="icon">搜</i>人才查询
          </button>
        <button :class="{ active: activeTab === 'favorites' }" @click="activeTab = 'favorites'">
          <i class="icon">藏</i>人才收藏
        </button>
        <button :class="{ active: activeTab === 'interviews' }" @click="activeTab = 'interviews'">
          <i class="icon">邀</i>面试邀约管理
        </button>
        <button :class="{ active: activeTab === 'profile' }" @click="activeTab = 'profile'">
          <i class="icon">企</i>企业资料
        </button>
        </div>

        <div class="tab-content">
          <!-- 收到的求职意向 -->
          <section v-if="activeTab === 'candidates'" class="content-section">
            <div class="section-header">
              <h2>收到的求职意向</h2>
              <div class="header-actions">
                <select v-model="applicationFilter" class="filter-select">
                  <option value="">全部状态</option>
                  <option value="SUBMITTED">待处理</option>
                  <option value="INTERVIEW">面试中</option>
                  <option value="OFFER">已发Offer</option>
                  <option value="REJECTED">不合适</option>
                </select>
                <button class="btn-refresh" @click="loadApplications">刷新</button>
              </div>
            </div>
            
            <div v-if="filteredApplications.length === 0" class="empty-state">
              <p>暂无求职意向</p>
            </div>
            <div v-else class="application-list">
              <div v-for="app in filteredApplications" :key="app.id" class="application-item">
                <div class="application-main">
                  <div class="candidate-avatar">{{ app.username?.substring(0, 1) || 'U' }}</div>
                  <div class="application-info">
                    <h4>{{ app.username || '求职者' }}</h4>
                    <p class="apply-job">应聘：{{ app.jobTitle }}</p>
                    <p class="apply-time">{{ formatDate(app.appliedAt) }}</p>
                  </div>
                  <div class="application-tags">
                    <span class="status-tag" :class="app.status.toLowerCase()">
                      {{ statusMap[app.status] }}
                    </span>
                    <span v-if="app.expectedSalary" class="salary-tag">{{ app.expectedSalary }}</span>
                  </div>
                </div>
                <div class="application-actions">
                  <button class="btn-link" @click="viewResume(app)">查看详情</button>
                  <button class="btn-primary btn-sm" @click="sendInterview(app)" v-if="app.status === 'SUBMITTED'">
                    发起面试
                  </button>
                  <button class="btn-success btn-sm" @click="sendOffer(app)" v-if="app.status === 'INTERVIEW'">
                    发送Offer
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- 招聘职位管理 -->
          <section v-if="activeTab === 'jobs'" class="content-section">
            <div class="section-header">
              <h2>招聘职位管理</h2>
              <button class="btn-primary" @click="activeTab = 'publish'">+ 发布新职位</button>
            </div>
            
            <div v-if="companyJobs.length === 0" class="empty-state">
              <p>暂无发布职位</p>
              <button class="btn-primary" @click="activeTab = 'publish'">立即发布</button>
            </div>
            <div v-else class="job-list">
              <div v-for="job in companyJobs" :key="job.id" class="job-item" :class="{ 'job-offline': job.offline }">
                <div class="job-main-info">
                  <h4>{{ job.title }}</h4>
                  <div class="job-meta">
                    <span class="meta-item">{{ job.location }}</span>
                    <span class="meta-item salary">{{ job.salary }}</span>
                    <span class="meta-item">{{ job.publishedAt || '今天' }}</span>
                  </div>
                  <div class="job-stats">
                    <span>浏览：{{ job.views || 0 }}</span>
                    <span>投递：{{ job.applications || 0 }}</span>
                  </div>
                </div>
                <div class="job-actions">
                  <button class="btn-link" @click="editJob(job)">编辑</button>
                  <button class="btn-link" @click="offlineJob(job)" v-if="!job.offline">下架</button>
                  <button class="btn-link" @click="onlineJob(job)" v-else>上架</button>
                  <button class="btn-link text-danger" @click="deleteJob(job)">删除</button>
                </div>
              </div>
            </div>
          </section>

          <!-- 快速发布职位 -->
          <section v-if="activeTab === 'publish'" class="content-section">
            <div class="section-header">
              <h2>{{ editingJobId ? '编辑职位' : '快速发布职位' }}</h2>
              <button v-if="editingJobId" class="btn-outline" @click="resetJobForm(); activeTab = 'jobs'">取消编辑</button>
            </div>
            
            <div class="publish-form">
              <div class="form-row">
                <div class="form-group">
                  <label>职位名称 <span class="required">*</span></label>
                  <input v-model="jobForm.title" placeholder="如：高级Java开发工程师" />
                </div>
                <div class="form-group">
                  <label>工作地点 <span class="required">*</span></label>
                  <input v-model="jobForm.location" placeholder="如：天津·河西区" />
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label>职位类别 <span class="required">*</span></label>
                  <select v-model="jobForm.category">
                    <option value="">请选择</option>
                    <option>技术</option>
                    <option>产品</option>
                    <option>设计</option>
                    <option>运营</option>
                    <option>市场</option>
                    <option>销售</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>薪资范围 <span class="required">*</span></label>
                  <select v-model="jobForm.salary">
                    <option value="">请选择</option>
                    <option>3-5K</option>
                    <option>5-10K</option>
                    <option>10-15K</option>
                    <option>15-25K</option>
                    <option>25-50K</option>
                    <option>50K以上</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>工作经验</label>
                  <select v-model="jobForm.experience">
                    <option>不限</option>
                    <option>应届生</option>
                    <option>1-3年</option>
                    <option>3-5年</option>
                    <option>5-10年</option>
                    <option>10年以上</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>学历要求</label>
                  <select v-model="jobForm.education">
                    <option>不限</option>
                    <option>大专</option>
                    <option>本科</option>
                    <option>硕士</option>
                    <option>博士</option>
                  </select>
                </div>
              </div>

              <div class="form-group full-width">
                <label>职位描述</label>
                <textarea v-model="jobForm.description" rows="5" placeholder="描述职位职责和要求..."></textarea>
              </div>

              <div class="form-actions">
                <button class="btn-outline" @click="resetJobForm">{{ editingJobId ? '取消' : '重置' }}</button>
                <button class="btn-primary" @click="createJob">{{ editingJobId ? '保存修改' : '立即发布' }}</button>
              </div>
              
              <p v-if="jobResult" :class="['result-message', jobResult.type]">
                {{ jobResult.message }}
              </p>
            </div>
          </section>

          <!-- 人才查询 -->
          <section v-if="activeTab === 'talents'" class="content-section">
            <div class="section-header">
              <h2>人才查询</h2>
            </div>
            
            <div class="talent-search">
              <div class="search-bar">
                <input 
                  v-model="talentSearch.keyword" 
                  @keyup.enter="searchTalents"
                  placeholder="搜索技能、职位、关键词..." 
                />
                <button class="btn-primary" @click="searchTalents">搜索</button>
              </div>
              <div class="search-filters">
                <select v-model="talentSearch.experience">
                  <option value="">工作经验</option>
                  <option>应届生</option>
                  <option>1-3年</option>
                  <option>3-5年</option>
                  <option>5-10年</option>
                </select>
                <select v-model="talentSearch.education">
                  <option value="">学历要求</option>
                  <option>大专</option>
                  <option>本科</option>
                  <option>硕士</option>
                  <option>博士</option>
                </select>
              </div>
            </div>

            <div v-if="searchResults.length === 0" class="empty-state">
              <p>暂无搜索结果</p>
              <p class="hint">输入关键词搜索人才简历</p>
            </div>
            <div v-else class="talent-list">
              <div v-for="talent in searchResults" :key="talent.id" class="talent-item">
                <div class="talent-avatar">{{ talent.name?.substring(0, 1) || 'T' }}</div>
                <div class="talent-info">
                  <h4>{{ talent.name || '求职者' }}</h4>
                  <p class="talent-desc">{{ talent.skills || '暂无技能描述' }}</p>
                  <div class="talent-tags">
                    <span v-if="talent.experience">{{ talent.experience }}</span>
                    <span v-if="talent.education">{{ talent.education }}</span>
                  </div>
                </div>
                <div class="talent-actions">
                  <button class="btn-link" @click="favoriteTalent(talent)">
                    {{ isTalentFavorited(talent.id) ? '★ 已收藏' : '☆ 收藏' }}
                  </button>
                  <button class="btn-primary btn-sm">沟通</button>
                </div>
              </div>
            </div>
          </section>

          <!-- 面试邀约管理 -->
          <section v-if="activeTab === 'interviews'" class="content-section">
            <div class="section-header">
              <h2>面试邀约管理</h2>
              <div class="header-actions">
                <select v-model="interviewFilter" class="filter-select">
                  <option value="">全部状态</option>
                  <option value="PENDING">待回复</option>
                  <option value="ACCEPTED">已同意</option>
                  <option value="REJECTED">已拒绝</option>
                </select>
                <button class="btn-refresh" @click="loadInterviews">刷新</button>
              </div>
            </div>
            
            <div v-if="filteredInterviews.length === 0" class="empty-state">
              <p>暂无面试邀约记录</p>
            </div>
            <div v-else class="interview-list">
              <div v-for="interview in filteredInterviews" :key="interview.id" class="interview-item">
                <div class="interview-main">
                  <div class="candidate-avatar">{{ interview.candidateName?.substring(0, 1) || 'C' }}</div>
                  <div class="interview-info">
                    <h4>{{ interview.candidateName || '候选人' }}</h4>
                    <p class="interview-job">职位：{{ interview.jobTitle }}</p>
                    <p class="interview-time">时间：{{ formatInterviewDateTime(interview.interviewTime) }}</p>
                    <p class="interview-location">地点：{{ interview.location }}</p>
                    <p class="interview-date">发送时间：{{ formatDate(interview.createdAt) }}</p>
                  </div>
                  <div class="interview-status">
                    <span class="status-badge" :class="interview.status.toLowerCase()">
                      {{ interviewStatusMap[interview.status] }}
                    </span>
                    <span v-if="interview.respondedAt" class="response-time">
                      {{ formatDate(interview.respondedAt) }}
                    </span>
                  </div>
                </div>
                <div class="interview-actions">
                  <button class="btn-link" @click="viewInterviewDetail(interview)">查看详情</button>
                  <button 
                    class="btn-primary btn-sm" 
                    v-if="interview.status === 'ACCEPTED'"
                    @click="confirmInterview(interview)"
                  >
                    确认安排
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- 人才收藏 -->
          <section v-if="activeTab === 'favorites'" class="content-section">
            <div class="section-header">
              <h2>人才收藏</h2>
              <button class="btn-refresh" @click="loadTalentFavorites">刷新</button>
            </div>
            
            <div v-if="talentFavorites.length === 0" class="empty-state">
              <p>暂无收藏人才</p>
            </div>
            <div v-else class="talent-list">
              <div v-for="talent in talentFavorites" :key="talent.id" class="talent-item">
                <div class="talent-avatar">{{ talent.name?.substring(0, 1) || 'T' }}</div>
                <div class="talent-info">
                  <h4>{{ talent.name || '求职者' }}</h4>
                  <p class="talent-desc">{{ talent.skills || '暂无技能描述' }}</p>
                  <div class="talent-tags">
                    <span v-if="talent.experience">{{ talent.experience }}</span>
                    <span v-if="talent.education">{{ talent.education }}</span>
                  </div>
                  <p class="favorite-time">收藏时间：{{ formatDate(talent.favoritedAt) }}</p>
                </div>
                <div class="talent-actions">
                  <button class="btn-link text-danger" @click="removeTalentFavorite(talent.id)">取消收藏</button>
                  <button class="btn-primary btn-sm" @click="sendRecruitIntent(talent)">发送招聘意向</button>
                </div>
              </div>
            </div>
          </section>

          <!-- 企业资料 -->
          <section v-if="activeTab === 'profile'" class="content-section">
            <div class="section-header">
              <h2>企业基本信息</h2>
              <button class="btn-primary" @click="updateCompanyInfo">保存修改</button>
            </div>
            
            <div class="profile-form">
              <div class="form-row">
                <div class="form-group">
                  <label>企业名称</label>
                  <input v-model="companyInfo.name" placeholder="请输入企业名称" />
                </div>
                <div class="form-group">
                  <label>所在行业</label>
                  <select v-model="companyInfo.industry">
                    <option>互联网</option>
                    <option>计算机软件</option>
                    <option>电子/半导体</option>
                    <option>金融</option>
                    <option>教育培训</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>企业规模</label>
                  <select v-model="companyInfo.scale">
                    <option>0-20人</option>
                    <option>20-99人</option>
                    <option>100-499人</option>
                    <option>500-999人</option>
                    <option>1000-9999人</option>
                    <option>10000人以上</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>融资阶段</label>
                  <select v-model="companyInfo.financing">
                    <option>未融资</option>
                    <option>天使轮</option>
                    <option>A轮</option>
                    <option>B轮</option>
                    <option>C轮</option>
                    <option>已上市</option>
                  </select>
                </div>
              </div>

              <div class="form-group full-width">
                <label>公司地址</label>
                <input v-model="companyInfo.address" placeholder="详细地址" />
              </div>

              <div class="form-group full-width">
                <label>公司简介</label>
                <textarea v-model="companyInfo.description" rows="5" placeholder="介绍您的公司..."></textarea>
              </div>

              <p v-if="profileResult" class="result-message success">
                {{ profileResult }}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>

    <!-- 查看简历弹窗 -->
    <div class="modal-overlay" v-if="showResumeDialog" @click="closeResumeDialog">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>求职者详情</h3>
          <button class="btn-close" @click="closeResumeDialog">×</button>
        </div>
        <div class="modal-body" v-if="selectedCandidate">
          <div class="detail-section">
            <h4>基本信息</h4>
            <div class="detail-grid">
              <div class="detail-item">
                <label>用户名：</label>
                <span>{{ selectedCandidate.username }}</span>
              </div>
              <div class="detail-item">
                <label>应聘职位：</label>
                <span>{{ selectedCandidate.jobTitle }}</span>
              </div>
              <div class="detail-item">
                <label>期望薪资：</label>
                <span>{{ selectedCandidate.expectedSalary || '面议' }}</span>
              </div>
              <div class="detail-item">
                <label>到岗时间：</label>
                <span>{{ selectedCandidate.availableTime || '随时' }}</span>
              </div>
            </div>
          </div>
          <div class="detail-section">
            <h4>自我介绍</h4>
            <p class="intro-text">{{ selectedCandidate.introduction || '暂无' }}</p>
          </div>
          <div class="detail-section" v-if="selectedCandidate.additionalNotes">
            <h4>附加说明</h4>
            <p class="intro-text">{{ selectedCandidate.additionalNotes }}</p>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-outline" @click="closeResumeDialog">关闭</button>
          <button class="btn-primary" @click="sendInterviewFromDialog" v-if="selectedCandidate && selectedCandidate.status === 'SUBMITTED'">
            发起面试
          </button>
        </div>
      </div>
    </div>

    <!-- 查看面试详情弹窗 -->
    <div class="modal-overlay" v-if="showInterviewDetailDialog" @click="closeInterviewDetailDialog">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>面试邀约详情</h3>
          <button class="btn-close" @click="closeInterviewDetailDialog">×</button>
        </div>
        <div class="modal-body" v-if="selectedInterview">
          <div class="detail-section">
            <h4>候选人信息</h4>
            <div class="detail-grid">
              <div class="detail-item">
                <label>姓名：</label>
                <span>{{ selectedInterview.candidateName }}</span>
              </div>
              <div class="detail-item">
                <label>应聘职位：</label>
                <span>{{ selectedInterview.jobTitle }}</span>
              </div>
            </div>
          </div>
          <div class="detail-section">
            <h4>面试安排</h4>
            <div class="detail-grid">
              <div class="detail-item">
                <label>面试时间：</label>
                <span>{{ formatInterviewDateTime(selectedInterview.interviewTime) }}</span>
              </div>
              <div class="detail-item">
                <label>面试地点：</label>
                <span>{{ selectedInterview.location }}</span>
              </div>
              <div class="detail-item" v-if="selectedInterview.interviewer">
                <label>面试官：</label>
                <span>{{ selectedInterview.interviewer }}</span>
              </div>
              <div class="detail-item">
                <label>邀约状态：</label>
                <span class="status-badge" :class="selectedInterview.status.toLowerCase()">
                  {{ interviewStatusMap[selectedInterview.status] }}
                </span>
              </div>
            </div>
          </div>
          <div class="detail-section" v-if="selectedInterview.notes">
            <h4>备注说明</h4>
            <p class="intro-text">{{ selectedInterview.notes }}</p>
          </div>
          <div class="detail-section">
            <h4>时间记录</h4>
            <div class="detail-grid">
              <div class="detail-item">
                <label>发送时间：</label>
                <span>{{ formatFullDate(selectedInterview.createdAt) }}</span>
              </div>
              <div class="detail-item" v-if="selectedInterview.respondedAt">
                <label>回复时间：</label>
                <span>{{ formatFullDate(selectedInterview.respondedAt) }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-outline" @click="closeInterviewDetailDialog">关闭</button>
        </div>
      </div>
    </div>

    <!-- 发送面试邀约弹窗 -->
    <div class="modal-overlay" v-if="showInterviewDialog" @click="closeInterviewDialog">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>发送面试邀约</h3>
          <button class="btn-close" @click="closeInterviewDialog">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>候选人</label>
            <input :value="interviewCandidate?.username" disabled />
          </div>
          <div class="form-group">
            <label>应聘职位</label>
            <input :value="interviewCandidate?.jobTitle" disabled />
          </div>
          <div class="form-group">
            <label>面试时间 <span class="required">*</span></label>
            <input type="datetime-local" v-model="interviewForm.time" />
          </div>
          <div class="form-group">
            <label>面试地点/方式 <span class="required">*</span></label>
            <input v-model="interviewForm.location" placeholder="如：公司会议室 或 视频面试" />
          </div>
          <div class="form-group">
            <label>面试官</label>
            <input v-model="interviewForm.interviewer" placeholder="面试官姓名" />
          </div>
          <div class="form-group">
            <label>备注说明</label>
            <textarea v-model="interviewForm.notes" rows="3" placeholder="其他需要候选人知道的信息..."></textarea>
          </div>
          <p v-if="interviewMessage" :class="['submit-message', interviewStatus]">
            {{ interviewMessage }}
          </p>
        </div>
        <div class="modal-footer">
          <button class="btn-outline" @click="closeInterviewDialog">取消</button>
          <button class="btn-primary" @click="submitInterview" :disabled="submitting">
            {{ submitting ? '发送中...' : '发送邀约' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from '../components/api';

const activeTab = ref('candidates');
const editingJobId = ref(null);

// 企业信息
const companyInfo = ref({
  name: '某科技公司',
  industry: '互联网',
  scale: '100-500人',
  financing: '未融资',
  logo: '',
  address: '',
  description: ''
});

// 职位表单
const jobForm = ref({
  title: '',
  location: '',
  category: '',
  salary: '',
  experience: '不限',
  education: '不限',
  description: ''
});

const jobResult = ref(null);

// 求职申请
const applicationsTable = ref([]);
const applicationFilter = ref('');

// 公司职位
const companyJobs = ref([]);

// 人才搜索
const talentSearch = ref({
  keyword: '',
  experience: '',
  education: ''
});
const searchResults = ref([]);

// 人才收藏
const talentFavorites = ref([]);

// 面试邀约列表
const interviewsList = ref([]);
const interviewFilter = ref('');

// 弹窗
const showResumeDialog = ref(false);
const showInterviewDialog = ref(false);
const showInterviewDetailDialog = ref(false);
const selectedCandidate = ref(null);
const interviewCandidate = ref(null);
const selectedInterview = ref(null);
const submitting = ref(false);
const interviewMessage = ref('');
const interviewStatus = ref('');
const profileResult = ref('');

const interviewForm = ref({
  time: '',
  location: '',
  interviewer: '',
  notes: ''
});

// 状态映射
const statusMap = {
  SUBMITTED: '待处理',
  INTERVIEW: '面试中',
  OFFER: '已发Offer',
  REJECTED: '不合适'
};

const interviewStatusMap = {
  PENDING: '待回复',
  ACCEPTED: '已同意面试',
  REJECTED: '已拒绝'
};

// 计算属性
const filteredApplications = computed(() => {
  if (!applicationFilter.value) return applicationsTable.value;
  return applicationsTable.value.filter(app => app.status === applicationFilter.value);
});

const interviewCount = computed(() => {
  return applicationsTable.value.filter(app => app.status === 'INTERVIEW').length;
});

const filteredInterviews = computed(() => {
  if (!interviewFilter.value) return interviewsList.value;
  return interviewsList.value.filter(inv => inv.status === interviewFilter.value);
});

// 加载数据
function loadApplications() {
  const allApplications = JSON.parse(localStorage.getItem('applications') || '[]');
  applicationsTable.value = allApplications;
}

async function loadTalentFavorites() {
  const companyId = getCompanyId();
  if (!companyId) {
    console.warn('无法获取企业ID，无法加载收藏列表');
    talentFavorites.value = [];
    return;
  }

  try {
    const favorites = await api(`/api/companies/${companyId}/talents/favorites`, {
      method: 'GET'
    });

    // 转换后端数据格式为前端格式
    talentFavorites.value = (favorites || []).map(fav => ({
      id: fav.jobSeeker?.id || fav.jobSeekerId || fav.id,
      name: fav.jobSeeker?.name || fav.jobSeekerName || fav.name || '求职者',
      phone: fav.jobSeeker?.phone || fav.phone || '',
      email: fav.jobSeeker?.email || fav.email || '',
      education: fav.jobSeeker?.education || fav.education || '',
      experience: fav.jobSeeker?.experience || fav.experience || '',
      skills: fav.jobSeeker?.skills || fav.skills || '暂无技能描述',
      favoritedAt: fav.createdAt || fav.favoritedAt || new Date().toISOString()
    }));
  } catch (error) {
    console.error('加载收藏列表失败:', error);
    talentFavorites.value = [];
  }
}

function loadInterviews() {
  const allInvitations = JSON.parse(localStorage.getItem('invitations') || '[]');
  // 这里应该筛选出属于当前企业的邀约，为了演示显示所有
  interviewsList.value = allInvitations;
}

// 格式化日期
function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return '刚刚';
  if (diffMins < 60) return `${diffMins}分钟前`;
  if (diffHours < 24) return `${diffHours}小时前`;
  if (diffDays < 7) return `${diffDays}天前`;
  
  return date.toLocaleDateString('zh-CN');
}

function formatFullDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatInterviewDateTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short'
  });
}

// 查看简历
function viewResume(app) {
  selectedCandidate.value = app;
  showResumeDialog.value = true;
}

function closeResumeDialog() {
  showResumeDialog.value = false;
}

// 发起面试
function sendInterview(app) {
  interviewCandidate.value = app;
  showInterviewDialog.value = true;
  interviewForm.value = {
    time: '',
    location: '',
    interviewer: '',
    notes: ''
  };
  interviewMessage.value = '';
}

function sendInterviewFromDialog() {
  closeResumeDialog();
  sendInterview(selectedCandidate.value);
}

function closeInterviewDialog() {
  showInterviewDialog.value = false;
}

async function submitInterview() {
  if (!interviewForm.value.time || !interviewForm.value.location) {
    interviewMessage.value = '请填写面试时间和地点';
    interviewStatus.value = 'error';
    return;
  }

  submitting.value = true;

  try {
    await new Promise(resolve => setTimeout(resolve, 1000));

    // 更新状态
    const allApplications = JSON.parse(localStorage.getItem('applications') || '[]');
    const appIndex = allApplications.findIndex(app => app.id === interviewCandidate.value.id);
    
    if (appIndex > -1) {
      allApplications[appIndex].status = 'INTERVIEW';
      localStorage.setItem('applications', JSON.stringify(allApplications));
    }

    // 创建邀约
    const invitation = {
      id: Date.now(),
      applicationId: interviewCandidate.value.id,
      jobTitle: interviewCandidate.value.jobTitle,
      companyName: companyInfo.value.name,
      candidateName: interviewCandidate.value.username,
      interviewTime: interviewForm.value.time,
      location: interviewForm.value.location,
      interviewer: interviewForm.value.interviewer,
      notes: interviewForm.value.notes,
      status: 'PENDING',
      createdAt: new Date().toISOString()
    };

    const invitations = JSON.parse(localStorage.getItem('invitations') || '[]');
    invitations.unshift(invitation);
    localStorage.setItem('invitations', JSON.stringify(invitations));

    interviewMessage.value = '面试邀约发送成功！';
    interviewStatus.value = 'success';

    loadApplications();

    setTimeout(() => {
      closeInterviewDialog();
    }, 1500);
  } catch (error) {
    interviewMessage.value = '发送失败，请稍后重试';
    interviewStatus.value = 'error';
  } finally {
    submitting.value = false;
  }
}

// 发送 Offer
function sendOffer(app) {
  if (confirm(`确定要向 ${app.username} 发送 Offer 吗？`)) {
    const allApplications = JSON.parse(localStorage.getItem('applications') || '[]');
    const appIndex = allApplications.findIndex(a => a.id === app.id);
    
    if (appIndex > -1) {
      allApplications[appIndex].status = 'OFFER';
      localStorage.setItem('applications', JSON.stringify(allApplications));
      loadApplications();
      alert('Offer 已发送！');
    }
  }
}

// 发布职位（新增或更新）
async function createJob() {
  if (!jobForm.value.title || !jobForm.value.location || !jobForm.value.salary) {
    jobResult.value = { type: 'error', message: '请填写必填项' };
    return;
  }

  const companyId = getCompanyId();
  if (!companyId) {
    jobResult.value = { type: 'error', message: '无法获取企业信息，请重新登录' };
    return;
  }

  try {
    // 解析薪资范围（例如："15-25K" -> {min: 15, max: 25}）
    let salaryMin = null;
    let salaryMax = null;
    if (jobForm.value.salary && jobForm.value.salary !== '面议') {
      const match = jobForm.value.salary.match(/(\d+)-(\d+)K/);
      if (match) {
        salaryMin = parseInt(match[1]);
        salaryMax = parseInt(match[2]);
      }
    }

    const payload = {
      title: jobForm.value.title,
      location: jobForm.value.location,
      category: jobForm.value.category,
      salaryMin: salaryMin,
      salaryMax: salaryMax,
      description: jobForm.value.description || '',
      employmentType: 'FULL_TIME'
    };

    let result;
    if (editingJobId.value) {
      // 更新职位
      result = await api(`/api/companies/${companyId}/job-posts/${editingJobId.value}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
      jobResult.value = { type: 'success', message: '职位更新成功！' };
      
      // 更新列表中的职位
      const index = companyJobs.value.findIndex(j => j.id === editingJobId.value);
      if (index > -1) {
        companyJobs.value[index] = {
          ...companyJobs.value[index],
          title: result.title,
          location: result.location,
          category: result.category,
          salary: formatSalary(result.salaryMin, result.salaryMax),
          description: result.description
        };
      }
    } else {
      // 创建新职位
      result = await api(`/api/companies/${companyId}/job-posts`, {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      jobResult.value = { type: 'success', message: '职位发布成功！' };
      
      // 添加到列表
      const newJob = {
        id: result.id,
        title: result.title,
        location: result.location,
        category: result.category,
        salary: formatSalary(result.salaryMin, result.salaryMax),
        description: result.description,
        publishedAt: new Date().toISOString(),
        views: 0,
        applications: 0,
        offline: false
      };
      companyJobs.value.unshift(newJob);
    }
    
    const wasEditing = !!editingJobId.value;
    setTimeout(() => {
      jobResult.value = null;
      resetJobForm();
      if (!wasEditing) {
        activeTab.value = 'jobs'; // 新建职位后切换到职位管理标签页
      } else {
        activeTab.value = 'jobs'; // 编辑完成后也切换到职位管理标签页
      }
    }, 2000);
  } catch (error) {
    console.error('发布/更新职位失败:', error);
    jobResult.value = { type: 'error', message: '操作失败: ' + (error.message || '未知错误') };
  }
}

// 格式化薪资显示
function formatSalary(min, max) {
  if (!min && !max) return '面议';
  if (!max) return `${min}K+`;
  if (!min) return `${max}K以下`;
  return `${min}-${max}K`;
}

function resetJobForm() {
  jobForm.value = {
    title: '',
    location: '',
    category: '',
    salary: '',
    experience: '不限',
    education: '不限',
    description: ''
  };
  editingJobId.value = null;
}

// 获取当前企业ID（从token中提取）
function getCompanyId() {
  try {
    const authRaw = localStorage.getItem('auth');
    if (!authRaw) return null;
    const auth = JSON.parse(authRaw);
    if (auth.token && auth.token.startsWith('enterprise-token-')) {
      return parseInt(auth.token.replace('enterprise-token-', ''));
    }
  } catch (error) {
    console.error('获取企业ID失败:', error);
  }
  return null;
}

// 编辑职位
function editJob(job) {
  // 解析薪资范围（例如："15-25K" -> {min: 15, max: 25}）
  let salaryMin = null;
  let salaryMax = null;
  if (job.salary && job.salary !== '面议') {
    const match = job.salary.match(/(\d+)-(\d+)K/);
    if (match) {
      salaryMin = parseInt(match[1]);
      salaryMax = parseInt(match[2]);
    }
  }
  
  // 填充表单
  jobForm.value = {
    title: job.title || '',
    location: job.location || '',
    category: job.category || '',
    salary: job.salary || '',
    experience: job.experience || '不限',
    education: job.education || '不限',
    description: job.description || ''
  };
  
  editingJobId.value = job.id;
  activeTab.value = 'publish'; // 切换到发布职位标签页
  
  // 滚动到表单
  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 100);
}

// 删除职位
async function deleteJob(job) {
  if (!confirm(`确定要删除职位"${job.title}"吗？此操作不可恢复。`)) {
    return;
  }
  
  const companyId = getCompanyId();
  if (!companyId) {
    alert('无法获取企业信息，请重新登录');
    return;
  }
  
  try {
    // 调用后端API删除职位
    await api(`/api/companies/${companyId}/job-posts/${job.id}`, {
      method: 'DELETE'
    });
    
    // 从列表中移除
    companyJobs.value = companyJobs.value.filter(j => j.id !== job.id);
    alert('职位删除成功');
  } catch (error) {
    console.error('删除职位失败:', error);
    alert('删除职位失败: ' + (error.message || '未知错误'));
  }
}

// 下架职位
function offlineJob(job) {
  if (!confirm(`确定要下架职位"${job.title}"吗？下架后求职者将无法看到该职位。`)) {
    return;
  }
  
  // 标记为下架状态（前端标记）
  job.offline = true;
  alert('职位已下架');
}

// 上架职位
function onlineJob(job) {
  // 取消下架标记
  job.offline = false;
  alert('职位已上架');
}

// 人才搜索
async function searchTalents() {
  const companyId = getCompanyId();
  if (!companyId) {
    alert('无法获取企业信息，请重新登录');
    return;
  }

  try {
    const payload = {
      keyword: talentSearch.value.keyword || null
    };

    const results = await api(`/api/companies/${companyId}/talents/search`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    // 转换后端数据格式为前端格式
    searchResults.value = (results || []).map(talent => ({
      id: talent.id,
      name: talent.name || '求职者',
      phone: talent.phone || '',
      email: talent.email || '',
      education: talent.education || '',
      experience: talent.experience || '',
      skills: talent.skills || '暂无技能描述'
    }));

    if (searchResults.value.length === 0) {
      // 可以显示提示信息，但不会影响用户体验
    }
  } catch (error) {
    console.error('搜索人才失败:', error);
    alert('搜索失败: ' + (error.message || '未知错误'));
    searchResults.value = [];
  }
}

// 收藏人才
async function favoriteTalent(talent) {
  const companyId = getCompanyId();
  if (!companyId) {
    alert('无法获取企业信息，请重新登录');
    return;
  }

  // 检查是否已收藏
  if (isTalentFavorited(talent.id)) {
    alert('已经收藏过该人才');
    return;
  }

  try {
    const created = await api(`/api/companies/${companyId}/talents/favorites?jobSeekerId=${talent.id}`, {
      method: 'POST'
    });

    const createdId = created?.jobSeekerId || talent.id;
    const favoriteRecord = {
      id: createdId,
      name: created?.jobSeekerName || talent.name || '求职者',
      phone: talent.phone || '',
      email: talent.email || '',
      education: talent.education || '',
      experience: talent.experience || '',
      skills: created?.skills || talent.skills || '暂无技能描述',
      favoritedAt: created?.createdAt || new Date().toISOString()
    };

    talentFavorites.value = [
      favoriteRecord,
      ...talentFavorites.value.filter(item => item.id !== createdId)
    ];

    // 同步后端列表，确保一致
    await loadTalentFavorites();
    alert('收藏成功！');
  } catch (error) {
    console.error('收藏人才失败:', error);
    alert('收藏失败: ' + (error.message || '未知错误'));
  }
}

function isTalentFavorited(talentId) {
  return talentFavorites.value.some(f => f.id === talentId);
}

async function removeTalentFavorite(talentId) {
  if (!confirm('确定要取消收藏吗？')) {
    return;
  }

  const companyId = getCompanyId();
  if (!companyId) {
    alert('无法获取企业信息，请重新登录');
    return;
  }

  try {
    await api(`/api/companies/${companyId}/talents/favorites?jobSeekerId=${talentId}`, {
      method: 'DELETE'
    });
    
    // 重新加载收藏列表
    await loadTalentFavorites();
    alert('取消收藏成功');
  } catch (error) {
    console.error('取消收藏失败:', error);
    alert('取消收藏失败: ' + (error.message || '未知错误'));
  }
}

// 发送招聘意向
async function sendRecruitIntent(talent) {
  const companyId = getCompanyId();
  if (!companyId) {
    alert('无法获取企业信息，请重新登录');
    return;
  }

  const defaultMessage = `您好${talent.name ? '，' + talent.name : ''}，我们对您的简历很感兴趣，期待沟通。`;
  const message = prompt('请输入招聘意向消息', defaultMessage);
  if (message == null) {
    return;
  }

  try {
    await api(`/api/companies/${companyId}/invitations`, {
      method: 'POST',
      body: JSON.stringify({
        jobSeekerId: talent.id,
        message: message.trim()
      })
    });
    alert('招聘意向已发送');
  } catch (error) {
    console.error('发送招聘意向失败:', error);
    alert('发送失败: ' + (error.message || '未知错误'));
  }
}

// 查看面试详情
function viewInterviewDetail(interview) {
  selectedInterview.value = interview;
  showInterviewDetailDialog.value = true;
}

function closeInterviewDetailDialog() {
  showInterviewDetailDialog.value = false;
  selectedInterview.value = null;
}

// 确认面试安排
function confirmInterview(interview) {
  alert(`已确认与 ${interview.candidateName} 的面试安排\n时间：${formatInterviewDateTime(interview.interviewTime)}\n地点：${interview.location}`);
}

// 更新企业信息
function updateCompanyInfo() {
  profileResult.value = '企业信息更新成功';
  setTimeout(() => profileResult.value = '', 3000);
}

// 加载企业职位列表
async function loadCompanyJobs() {
  const companyId = getCompanyId();
  if (!companyId) {
    console.warn('无法获取企业ID，无法加载职位列表');
    return;
  }

  try {
    const jobs = await api(`/api/companies/${companyId}/job-posts`, {
      method: 'GET'
    });
    
    // 转换后端数据格式为前端格式
    companyJobs.value = (jobs || []).map(job => ({
      id: job.id,
      title: job.title,
      location: job.location || '未知',
      category: job.category || '其他',
      salary: formatSalary(job.salaryMin, job.salaryMax),
      description: job.description || '',
      experience: '不限',
      education: '不限',
      publishedAt: new Date().toISOString(),
      views: 0,
      applications: 0,
      offline: false // 后端暂无该字段，默认为false
    }));
  } catch (error) {
    console.error('加载职位列表失败:', error);
    // 如果API失败，保持空数组
    companyJobs.value = [];
  }
}

onMounted(() => {
  loadApplications();
  loadTalentFavorites();
  loadInterviews();
  loadCompanyJobs();
});
</script>

<style scoped>
/* ===== HarmonyOS 5 Dark Space Theme - Enterprise Dashboard ===== */
.enterprise-dashboard {
  min-height: 100vh;
  padding: 20px 0 60px;
  position: relative;
}

/* 企业头部 - Dark Theme */
.enterprise-header {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 24px 30px;
  border-radius: 16px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  border: 1px solid rgba(100, 180, 255, 0.15);
  transition: all 0.3s ease;
}

.enterprise-header:hover {
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.4), 0 0 60px rgba(0,125,255,0.15);
  border-color: rgba(100, 180, 255, 0.25);
}

.company-profile {
  display: flex;
  gap: 20px;
  align-items: center;
}

.company-avatar {
  width: 72px;
  height: 72px;
  border-radius: 12px;
  border: 2px solid rgba(100, 180, 255, 0.3);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.15);
}

.company-avatar img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.avatar-placeholder {
  font-size: 28px;
  font-weight: bold;
  background: var(--h-primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.company-meta h1 {
  margin: 0 0 10px;
  font-size: 22px;
  color: #FFFFFF;
}

.company-tags {
  display: flex;
  gap: 8px;
}

.company-tags .tag {
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  font-size: 13px;
  color: rgba(180, 210, 255, 0.8);
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.btn-edit-profile {
  padding: 10px 24px;
  background: transparent;
  border: 1px solid rgba(0, 196, 204, 0.5);
  color: #00C4CC;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
}

.btn-edit-profile:hover {
  background: var(--h-primary-gradient);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 4px 20px rgba(0, 125, 255, 0.4);
}

/* 统计卡片 - Dark Theme */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 20px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.08);
  border: 1px solid rgba(100, 180, 255, 0.12);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), 0 0 50px rgba(0,125,255,0.15);
  border-color: rgba(100, 180, 255, 0.25);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  background: rgba(0, 125, 255, 0.15) !important;
  color: #00C4CC;
  border: 1px solid rgba(0, 196, 204, 0.2);
}

.stat-number {
  font-size: 28px;
  font-weight: bold;
  color: #FFFFFF;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  color: rgba(180, 210, 255, 0.6);
}

/* 主内容区 - Dark Theme */
.main-content {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  border: 1px solid rgba(100, 180, 255, 0.15);
  overflow: hidden;
}

.tabs-nav {
  display: flex;
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
  overflow-x: auto;
  background: rgba(255, 255, 255, 0.02);
}

.tabs-nav button {
  padding: 16px 24px;
  background: none;
  border: none;
  font-size: 15px;
  color: rgba(180, 210, 255, 0.6);
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 2px solid transparent;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 6px;
}

.tabs-nav button:hover {
  color: #00C4CC;
  background: rgba(0, 196, 204, 0.05);
}

.tabs-nav button.active {
  color: #00C4CC;
  border-bottom-color: #00C4CC;
  font-weight: 500;
  background: rgba(0, 196, 204, 0.08);
}

.tabs-nav .icon {
  font-style: normal;
}

.tab-content {
  min-height: 400px;
}

.content-section {
  padding: 24px 30px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
}

.section-header h2 {
  margin: 0;
  font-size: 18px;
  color: #FFFFFF;
}

.header-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.filter-select {
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(100, 180, 255, 0.2);
  border-radius: 6px;
  font-size: 14px;
  color: rgba(180, 210, 255, 0.8);
  transition: all 0.3s ease;
}

.filter-select:focus {
  outline: none;
  border-color: rgba(0, 196, 204, 0.5);
  box-shadow: 0 0 15px rgba(0, 196, 204, 0.2);
}

.filter-select option {
  background: #1a1f35;
  color: #FFFFFF;
}

.btn-refresh {
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(100, 180, 255, 0.15);
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  color: rgba(180, 210, 255, 0.7);
  transition: all 0.3s ease;
}

.btn-refresh:hover {
  background: rgba(0, 196, 204, 0.1);
  border-color: rgba(0, 196, 204, 0.3);
  color: #00C4CC;
}

/* 申请列表 - Dark Theme */
.application-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.application-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(100, 180, 255, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.application-item:hover {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.1);
  border-color: rgba(0, 196, 204, 0.4);
  background: rgba(255, 255, 255, 0.05);
  transform: translateX(4px);
}

.application-main {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
}

.candidate-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--h-primary-gradient);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  box-shadow: 0 4px 15px rgba(0, 125, 255, 0.3);
}

.application-info h4 {
  margin: 0 0 6px;
  font-size: 16px;
  color: #FFFFFF;
}

.apply-job {
  color: rgba(180, 210, 255, 0.7);
  font-size: 14px;
  margin: 4px 0;
}

.apply-time {
  color: rgba(180, 210, 255, 0.5);
  font-size: 12px;
  margin: 0;
}

.application-tags {
  display: flex;
  gap: 8px;
  margin-left: auto;
  margin-right: 20px;
}

.status-tag {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
}

.status-tag.submitted {
  background: rgba(0, 125, 255, 0.15);
  color: #64B5F6;
  border: 1px solid rgba(0, 125, 255, 0.3);
}

.status-tag.interview {
  background: rgba(255, 195, 0, 0.15);
  color: #FFD54F;
  border: 1px solid rgba(255, 195, 0, 0.3);
}

.status-tag.offer {
  background: rgba(0, 181, 120, 0.15);
  color: #69F0AE;
  border: 1px solid rgba(0, 181, 120, 0.3);
}

.status-tag.rejected {
  background: rgba(250, 81, 81, 0.15);
  color: #FF8A80;
  border: 1px solid rgba(250, 81, 81, 0.3);
}

.salary-tag {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  background: rgba(255, 149, 0, 0.15);
  color: #FFB74D;
  border: 1px solid rgba(255, 149, 0, 0.3);
}

.application-actions {
  display: flex;
  gap: 8px;
  flex-direction: column;
}

/* 职位列表 - Dark Theme */
.job-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.job-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(100, 180, 255, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.job-item:hover {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.1);
  border-color: rgba(0, 196, 204, 0.4);
  background: rgba(255, 255, 255, 0.05);
  transform: translateX(4px);
}

.job-item.job-offline {
  opacity: 0.5;
  background: rgba(255, 255, 255, 0.02);
}

.job-item.job-offline .job-main-info h4::after {
  content: '（已下架）';
  color: rgba(180, 210, 255, 0.4);
  font-size: 12px;
  font-weight: normal;
  margin-left: 8px;
}

.job-main-info h4 {
  margin: 0 0 10px;
  font-size: 16px;
  color: #FFFFFF;
}

.job-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
}

.meta-item {
  font-size: 13px;
  color: rgba(180, 210, 255, 0.7);
}

.meta-item.salary {
  color: #FF9500;
  font-weight: 500;
}

.job-stats {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: rgba(180, 210, 255, 0.5);
}

.job-actions {
  display: flex;
  gap: 12px;
}

/* 表单 - Dark Theme */
.publish-form,
.profile-form {
  max-width: 800px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group.full-width {
  grid-column: span 2;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: rgba(220, 230, 255, 0.9);
}

.required {
  color: #FF8A80;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(100, 180, 255, 0.15);
  border-radius: 8px;
  font-size: 14px;
  color: #FFFFFF;
  transition: all 0.3s ease;
  font-family: inherit;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: rgba(180, 210, 255, 0.4);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: rgba(0, 196, 204, 0.5);
  box-shadow: 0 0 20px rgba(0, 196, 204, 0.2);
  background: rgba(255, 255, 255, 0.08);
}

.form-group select option {
  background: #1a1f35;
  color: #FFFFFF;
}

.form-group textarea {
  resize: vertical;
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
}

.result-message {
  margin-top: 16px;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  text-align: center;
}

.result-message.success {
  background: rgba(0, 181, 120, 0.15);
  color: #69F0AE;
  border: 1px solid rgba(0, 181, 120, 0.3);
}

.result-message.error {
  background: rgba(250, 81, 81, 0.15);
  color: #FF8A80;
  border: 1px solid rgba(250, 81, 81, 0.3);
}

/* 人才搜索 - Dark Theme */
.talent-search {
  margin-bottom: 24px;
}

.search-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.search-bar input {
  flex: 1;
  padding: 14px 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(100, 180, 255, 0.2);
  border-radius: 10px;
  font-size: 15px;
  color: #FFFFFF;
  transition: all 0.3s ease;
}

.search-bar input::placeholder {
  color: rgba(180, 210, 255, 0.4);
}

.search-bar input:focus {
  outline: none;
  border-color: rgba(0, 196, 204, 0.5);
  box-shadow: 0 0 25px rgba(0, 196, 204, 0.2);
  background: rgba(255, 255, 255, 0.08);
}

.search-filters {
  display: flex;
  gap: 12px;
}

.search-filters select {
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(100, 180, 255, 0.15);
  border-radius: 8px;
  font-size: 14px;
  color: rgba(180, 210, 255, 0.8);
  transition: all 0.3s ease;
}

.search-filters select:focus {
  outline: none;
  border-color: rgba(0, 196, 204, 0.5);
}

.search-filters select option {
  background: #1a1f35;
  color: #FFFFFF;
}

/* 面试邀约列表 - Dark Theme */
.interview-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.interview-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(100, 180, 255, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
  gap: 20px;
}

.interview-item:hover {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.1);
  border-color: rgba(0, 196, 204, 0.4);
  background: rgba(255, 255, 255, 0.05);
}

.interview-main {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
}

.interview-info h4 {
  margin: 0 0 6px;
  font-size: 16px;
  color: #FFFFFF;
}

.interview-job,
.interview-time,
.interview-location {
  font-size: 13px;
  color: rgba(180, 210, 255, 0.7);
  margin: 4px 0;
}

.interview-date {
  font-size: 12px;
  color: rgba(180, 210, 255, 0.5);
  margin: 4px 0;
}

.interview-status {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.status-badge {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.status-badge.pending {
  background: rgba(255, 195, 0, 0.15);
  color: #FFD54F;
  border: 1px solid rgba(255, 195, 0, 0.3);
}

.status-badge.accepted {
  background: rgba(0, 181, 120, 0.15);
  color: #69F0AE;
  border: 1px solid rgba(0, 181, 120, 0.3);
}

.status-badge.rejected {
  background: rgba(250, 81, 81, 0.15);
  color: #FF8A80;
  border: 1px solid rgba(250, 81, 81, 0.3);
}

.response-time {
  font-size: 11px;
  color: rgba(180, 210, 255, 0.5);
}

.interview-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* 人才列表 - Dark Theme */
.talent-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.talent-item {
  display: flex;
  align-items: center;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(100, 180, 255, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
  gap: 16px;
}

.talent-item:hover {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.1);
  border-color: rgba(0, 196, 204, 0.4);
  background: rgba(255, 255, 255, 0.05);
  transform: translateX(4px);
}

.talent-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  flex-shrink: 0;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.talent-info {
  flex: 1;
}

.talent-info h4 {
  margin: 0 0 8px;
  font-size: 16px;
  color: #FFFFFF;
}

.talent-desc {
  color: rgba(180, 210, 255, 0.7);
  font-size: 14px;
  margin: 4px 0 8px;
}

.talent-tags {
  display: flex;
  gap: 8px;
}

.talent-tags span {
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  font-size: 12px;
  color: rgba(180, 210, 255, 0.7);
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.favorite-time {
  font-size: 12px;
  color: rgba(180, 210, 255, 0.5);
  margin-top: 4px;
}

.talent-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* 按钮 - Dark Theme */
.btn-link {
  background: none;
  border: none;
  color: #00C4CC;
  cursor: pointer;
  font-size: 14px;
  padding: 6px 16px;
  transition: all 0.3s ease;
}

.btn-link:hover {
  color: #00E5E5;
  text-shadow: 0 0 10px rgba(0, 196, 204, 0.5);
}

.btn-link.text-danger {
  color: #FF8A80;
}

.btn-link.text-danger:hover {
  color: #FF5252;
  text-shadow: 0 0 10px rgba(255, 82, 82, 0.5);
}

.btn-primary {
  padding: 10px 24px;
  background: var(--h-primary-gradient);
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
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
  transition: left 0.5s ease;
}

.btn-primary:hover::before {
  left: 100%;
}

.btn-primary:hover {
  box-shadow: 0 4px 20px rgba(0, 125, 255, 0.4);
  transform: translateY(-2px);
}

.btn-primary.btn-sm {
  padding: 8px 16px;
  font-size: 13px;
}

.btn-success {
  background: linear-gradient(135deg, #00B578 0%, #00D68F 100%);
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s ease;
}

.btn-success:hover {
  box-shadow: 0 4px 15px rgba(0, 181, 120, 0.4);
  transform: translateY(-2px);
}

.btn-success.btn-sm {
  padding: 6px 14px;
}

.btn-outline {
  padding: 10px 24px;
  background: transparent;
  border: 1px solid rgba(100, 180, 255, 0.3);
  color: rgba(180, 210, 255, 0.8);
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  transition: all 0.3s ease;
}

.btn-outline:hover {
  border-color: rgba(0, 196, 204, 0.5);
  color: #00C4CC;
  background: rgba(0, 196, 204, 0.1);
}

/* 空状态 - Dark Theme */
.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: rgba(180, 210, 255, 0.5);
}

.empty-state p {
  font-size: 16px;
  margin-bottom: 8px;
}

.hint {
  font-size: 14px;
  color: rgba(180, 210, 255, 0.4);
}

/* 弹窗样式 - Dark Theme */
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
  border-radius: 16px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 80px rgba(0, 125, 255, 0.15);
  border: 1px solid rgba(100, 180, 255, 0.2);
}

.modal-header {
  padding: 20px 24px;
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.02);
}

.modal-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #FFFFFF;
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
  background: rgba(255, 82, 82, 0.2);
  color: #FF8A80;
}

.modal-body {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
}

.detail-section {
  margin-bottom: 24px;
}

.detail-section h4 {
  margin: 0 0 12px;
  font-size: 15px;
  font-weight: 600;
  padding-left: 10px;
  border-left: 3px solid #00C4CC;
  color: #FFFFFF;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.detail-item {
  font-size: 14px;
  color: rgba(180, 210, 255, 0.8);
}

.detail-item label {
  color: rgba(180, 210, 255, 0.5);
  margin-right: 8px;
}

.intro-text {
  font-size: 14px;
  line-height: 1.8;
  color: rgba(180, 210, 255, 0.8);
  white-space: pre-wrap;
  background: rgba(255, 255, 255, 0.03);
  padding: 12px;
  border-radius: 8px;
  margin: 0;
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.submit-message {
  margin-top: 16px;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  text-align: center;
}

.submit-message.success {
  background: rgba(0, 181, 120, 0.15);
  color: #69F0AE;
  border: 1px solid rgba(0, 181, 120, 0.3);
}

.submit-message.error {
  background: rgba(250, 81, 81, 0.15);
  color: #FF8A80;
  border: 1px solid rgba(250, 81, 81, 0.3);
}

.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid rgba(100, 180, 255, 0.1);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  background: rgba(255, 255, 255, 0.02);
}

.btn-primary:disabled {
  background: rgba(100, 100, 100, 0.3);
  cursor: not-allowed;
  box-shadow: none;
}

/* 响应式 */
@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .enterprise-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .form-group.full-width {
    grid-column: span 1;
  }
  
  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
