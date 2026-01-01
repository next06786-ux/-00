<template>
  <div class="h-profile-page">
    <div class="shell h-profile-content">
    <!-- Sidebar -->
    <aside class="h-sidebar animate-fadeInLeft">
      <div class="h-sidebar__user">
        <div class="h-sidebar__avatar">
          <img src="https://img.bosszhipin.com/beijin/mcs/useravatar/20190123/20190123164920_1548233360697_avatar_unknown.png" alt="头像" />
        </div>
        <h3 class="h-sidebar__name">{{ auth?.username || '求职者' }}</h3>
        <span class="h-sidebar__badge">个人求职</span>
      </div>
      
      <nav class="h-sidebar__menu">
        <a 
          v-for="item in menuItems" 
          :key="item.key"
          :class="['h-sidebar__item', { active: activeTab === item.key }]" 
          @click="activeTab = item.key"
        >
          <span class="h-sidebar__icon">{{ item.icon }}</span>
          <span class="h-sidebar__text">{{ item.label }}</span>
        </a>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="h-main animate-fadeInUp">
      <!-- Profile Section -->
      <section v-if="activeTab === 'profile'" class="h-panel">
        <div class="h-panel__header">
          <h2>我的在线简历</h2>
          <button class="h-panel__action" @click="updateProfile">保存修改</button>
        </div>
        <div class="h-panel__body">
          <div class="h-form-grid">
            <div class="h-form-group">
              <label>姓名</label>
              <input v-model="profileForm.name" placeholder="请输入真实姓名" />
            </div>
            <div class="h-form-group">
              <label>最高学历</label>
              <select v-model="profileForm.education">
                <option value="">请选择</option>
                <option value="大专">大专</option>
                <option value="本科">本科</option>
                <option value="硕士">硕士</option>
                <option value="博士">博士</option>
              </select>
            </div>
            <div class="h-form-group h-form-group--full">
              <label>专业技能</label>
              <textarea v-model="profileForm.skills" rows="4" placeholder="例如：Java, Vue, MySQL..."></textarea>
            </div>
          </div>
          <Transition name="fade">
            <div v-if="profileResult" :class="['h-message', profileResult.error ? 'h-message--error' : 'h-message--success']">
              {{ profileResult.message || profileResult.error }}
            </div>
          </Transition>
        </div>
      </section>

      <!-- Job Intent Section -->
      <section v-if="activeTab === 'intents'" class="h-panel">
        <div class="h-panel__header">
          <h2>求职意向</h2>
          <button class="h-panel__action" @click="createIntent">添加意向</button>
        </div>
        <div class="h-panel__body">
          <div class="h-form-grid">
            <div class="h-form-group">
              <label>期望薪资 (K)</label>
              <input type="number" v-model="intentForm.expectedSalary" placeholder="例如：15" />
            </div>
            <div class="h-form-group">
              <label>期望城市</label>
              <input v-model="intentForm.location" placeholder="例如：天津" />
            </div>
            <div class="h-form-group">
              <label>期望职位</label>
              <input v-model="intentForm.category" placeholder="例如：Java开发" />
            </div>
          </div>
          <Transition name="fade">
            <div v-if="intentResult" class="h-message h-message--success">意向已更新</div>
          </Transition>
        </div>
      </section>

      <!-- Applications Section -->
      <section v-if="activeTab === 'applications'" class="h-panel">
        <div class="h-panel__header">
          <h2>投递记录</h2>
          <button class="h-panel__refresh" @click="loadApplicationsList">刷新</button>
        </div>
        <div class="h-panel__body">
          <div v-if="applications.length === 0" class="h-empty">
            <div class="h-empty__icon">无</div>
            <p class="h-empty__text">暂无投递记录</p>
            <RouterLink to="/jobs" class="h-empty__action">去看看职位 →</RouterLink>
          </div>
          <div v-else class="h-list">
            <div class="h-application-card" v-for="app in applications" :key="app.id">
              <div class="h-application-card__main">
                <h4 class="h-application-card__title">{{ app.jobTitle }}</h4>
                <div class="h-application-card__meta">
                  <span class="h-application-card__company">{{ app.companyName }}</span>
                  <span class="h-application-card__salary">{{ app.salary }}</span>
                  <span class="h-application-card__location">{{ app.location }}</span>
                </div>
                <p class="h-application-card__time">投递时间：{{ formatDate(app.appliedAt) }}</p>
              </div>
              <div class="h-application-card__status">
                <span :class="['h-status-badge', 'h-status-badge--' + app.status.toLowerCase()]">
                  {{ statusMap[app.status] || app.status }}
                </span>
                <button class="h-link-btn" @click="viewJobDetail(app.jobId)">查看职位</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Favorites Section -->
      <section v-if="activeTab === 'favorites'" class="h-panel">
        <div class="h-panel__header">
          <h2>我的收藏</h2>
          <button class="h-panel__refresh" @click="loadFavorites">刷新</button>
        </div>
        <div class="h-panel__body">
          <div v-if="favorites.length === 0" class="h-empty">
            <div class="h-empty__icon">无</div>
            <p class="h-empty__text">暂无收藏职位</p>
            <RouterLink to="/jobs" class="h-empty__action">去收藏职位 →</RouterLink>
          </div>
          <div v-else class="h-list">
            <div class="h-favorite-card" v-for="fav in favorites" :key="fav.id">
              <div class="h-favorite-card__main">
                <h4 class="h-favorite-card__title">{{ fav.jobTitle }}</h4>
                <div class="h-favorite-card__meta">
                  <span>{{ fav.companyName }}</span>
                  <span class="h-favorite-card__salary">{{ fav.salary }}</span>
                </div>
                <div class="h-favorite-card__tags">
                  <span class="h-mini-tag">{{ fav.experience }}</span>
                  <span class="h-mini-tag">{{ fav.education }}</span>
                </div>
              </div>
              <div class="h-favorite-card__actions">
                <button class="h-btn-primary" @click="viewJobDetail(fav.jobId)">查看</button>
                <button class="h-btn-outline" @click="removeFavorite(fav.jobId)">取消</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Invitations Section -->
      <section v-if="activeTab === 'invitations'" class="h-panel">
        <div class="h-panel__header">
          <h2>面试邀约</h2>
          <button class="h-panel__refresh" @click="loadInvitations">刷新</button>
        </div>
        <div class="h-panel__body">
          <div v-if="invitationList.length === 0" class="h-empty">
            <div class="h-empty__icon">无</div>
            <p class="h-empty__text">暂无邀约消息</p>
          </div>
          <div v-else class="h-list">
            <div class="h-invite-card" v-for="inv in invitationList" :key="inv.id">
              <div class="h-invite-card__header">
                <h4>{{ inv.companyName || '公司名称' }}</h4>
                <span class="h-invite-card__time">{{ formatInvitationDate(inv.createdAt) }}</span>
              </div>
              <div class="h-invite-card__body">
                <p><strong>职位：</strong>{{ inv.jobTitle }}</p>
                <p><strong>时间：</strong>{{ formatInterviewTime(inv.interviewTime) }}</p>
                <p><strong>地点：</strong>{{ inv.location }}</p>
                <p v-if="inv.interviewer"><strong>面试官：</strong>{{ inv.interviewer }}</p>
              </div>
              <div class="h-invite-card__footer" v-if="inv.status === 'PENDING'">
                <button class="h-btn-primary" @click="respondInvitation(inv, true)">接受邀约</button>
                <button class="h-btn-outline" @click="respondInvitation(inv, false)">婉拒</button>
              </div>
              <div class="h-invite-card__footer" v-else>
                <span :class="['h-status-text', inv.status === 'ACCEPTED' ? 'h-status-text--success' : 'h-status-text--error']">
                  {{ inv.status === 'ACCEPTED' ? '✓ 已接受' : '✗ 已拒绝' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const activeTab = ref('profile');
const auth = ref(JSON.parse(localStorage.getItem('auth') || '{}'));
const profileForm = ref({ name: '', education: '', skills: '' });
const intentForm = ref({ expectedSalary: '', location: '', category: '' });
const applications = ref([]);
const favorites = ref([]);
const invitationList = ref([]);
const profileResult = ref(null);
const intentResult = ref(false);

const menuItems = [
  { key: 'profile', icon: '简', label: '我的简历' },
  { key: 'intents', icon: '意', label: '求职意向' },
  { key: 'applications', icon: '投', label: '投递记录' },
  { key: 'favorites', icon: '藏', label: '我的收藏' },
  { key: 'invitations', icon: '邀', label: '面试邀约' },
];

const statusMap = {
  SUBMITTED: '已投递',
  VIEWED: '被查看',
  INTERVIEW: '面试中',
  OFFER: '已录用',
  REJECTED: '不合适'
};

onMounted(() => {
  if (auth.value.token) {
    loadApplicationsList();
    loadFavorites();
    loadInvitations();
  }
});

function loadApplicationsList() {
  const allApplications = JSON.parse(localStorage.getItem('applications') || '[]');
  applications.value = allApplications.filter(app => app.username === auth.value.username);
}

function loadFavorites() {
  const allFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  favorites.value = allFavorites.filter(fav => fav.username === auth.value.username);
}

function loadInvitations() {
  const allInvitations = JSON.parse(localStorage.getItem('invitations') || '[]');
  invitationList.value = allInvitations.filter(inv => inv.candidateName === auth.value.username);
}

function removeFavorite(jobId) {
  const allFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  const updated = allFavorites.filter(fav => !(fav.jobId === jobId && fav.username === auth.value.username));
  localStorage.setItem('favorites', JSON.stringify(updated));
  loadFavorites();
}

function respondInvitation(invitation, accept) {
  if (confirm(`确定要${accept ? '接受' : '拒绝'}这个面试邀约吗？`)) {
    const allInvitations = JSON.parse(localStorage.getItem('invitations') || '[]');
    const idx = allInvitations.findIndex(inv => inv.id === invitation.id);
    if (idx > -1) {
      allInvitations[idx].status = accept ? 'ACCEPTED' : 'REJECTED';
      localStorage.setItem('invitations', JSON.stringify(allInvitations));
      loadInvitations();
    }
  }
}

function formatDate(dateString) {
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

function formatInvitationDate(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
}

function formatInterviewTime(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleString('zh-CN');
}

function viewJobDetail(jobId) {
  window.location.href = `/job/${jobId}`;
}

function updateProfile() {
  profileResult.value = { message: '保存成功' };
  setTimeout(() => profileResult.value = null, 3000);
}

function createIntent() {
  intentResult.value = true;
  setTimeout(() => intentResult.value = false, 3000);
}
</script>


<style scoped>
/* ===== HarmonyOS 5 Dark Theme - Job Seeker Page ===== */
.h-profile-page {
  min-height: calc(100vh - 200px);
  position: relative;
  padding-top: var(--h-space-8);
}

.h-profile-content {
  display: flex;
  gap: var(--h-space-6);
  padding: var(--h-space-8) var(--h-space-4);
  position: relative;
  z-index: 5;
}

/* Sidebar - Dark Theme */
.h-sidebar {
  width: 260px;
  flex-shrink: 0;
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--h-radius-xl);
  padding: var(--h-space-6);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  height: fit-content;
  position: sticky;
  top: 88px;
  border: 1px solid rgba(100, 180, 255, 0.15);
  transition: all 0.3s ease;
}

.h-sidebar:hover {
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.4), 0 0 60px rgba(0,125,255,0.15);
  border-color: rgba(100, 180, 255, 0.25);
}

.h-sidebar__user {
  text-align: center;
  padding-bottom: var(--h-space-5);
  margin-bottom: var(--h-space-5);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.h-sidebar__avatar {
  width: 80px;
  height: 80px;
  margin: 0 auto var(--h-space-3);
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.2);
  border: 3px solid rgba(100, 180, 255, 0.3);
  transition: all 0.3s ease;
}

.h-sidebar__avatar:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 30px rgba(0, 0, 0, 0.4), 0 0 40px rgba(0,125,255,0.3);
}

.h-sidebar__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.h-sidebar__name {
  font-size: var(--h-font-size-lg);
  font-weight: var(--h-font-weight-semibold);
  color: #FFFFFF;
  margin-bottom: var(--h-space-2);
}

.h-sidebar__badge {
  display: inline-block;
  padding: var(--h-space-1) var(--h-space-3);
  background: linear-gradient(135deg, rgba(0, 125, 255, 0.3) 0%, rgba(0, 196, 204, 0.3) 100%);
  color: #00C4CC;
  font-size: var(--h-font-size-xs);
  border-radius: var(--h-radius-full);
  border: 1px solid rgba(0, 196, 204, 0.3);
}

.h-sidebar__menu {
  display: flex;
  flex-direction: column;
  gap: var(--h-space-1);
}

.h-sidebar__item {
  display: flex;
  align-items: center;
  gap: var(--h-space-3);
  padding: var(--h-space-3) var(--h-space-4);
  border-radius: var(--h-radius-md);
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  transition: all 0.3s ease;
}

.h-sidebar__item:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF;
}

.h-sidebar__item.active {
  background: var(--h-primary-gradient);
  color: #FFFFFF;
  box-shadow: 0 4px 15px rgba(0, 125, 255, 0.4);
  transform: translateX(4px);
}

.h-sidebar__icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--h-radius-sm);
  font-size: 12px;
  font-weight: var(--h-font-weight-medium);
}

.h-sidebar__item.active .h-sidebar__icon {
  background: rgba(255, 255, 255, 0.2);
}

.h-sidebar__text {
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
}

/* Main Content */
.h-main {
  flex: 1;
  min-width: 0;
}

/* Panel - Dark Theme */
.h-panel {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--h-radius-xl);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  overflow: hidden;
  border: 1px solid rgba(100, 180, 255, 0.15);
  transition: all 0.3s ease;
}

.h-panel:hover {
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.4), 0 0 60px rgba(0,125,255,0.15);
  border-color: rgba(100, 180, 255, 0.25);
}

.h-panel__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--h-space-5) var(--h-space-6);
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
}

.h-panel__header h2 {
  font-size: var(--h-font-size-xl);
  font-weight: var(--h-font-weight-semibold);
  color: #FFFFFF;
}

.h-panel__action {
  padding: var(--h-space-2) var(--h-space-5);
  background: var(--h-primary-gradient);
  color: var(--h-text-inverse);
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  border-radius: var(--h-radius-sm);
  transition: all var(--h-duration-fast) var(--h-ease-out);
  position: relative;
  overflow: hidden;
}

.h-panel__action::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s ease;
}

.h-panel__action:hover::before {
  left: 100%;
}

.h-panel__action:hover {
  box-shadow: 0 4px 15px rgba(0, 125, 255, 0.4);
  transform: translateY(-2px);
}

.h-panel__refresh {
  font-size: var(--h-font-size-sm);
  color: rgba(180, 210, 255, 0.6);
  padding: var(--h-space-2);
  background: rgba(255, 255, 255, 0.05);
  border-radius: var(--h-radius-sm);
  transition: all 0.3s ease;
}

.h-panel__refresh:hover {
  color: #00C4CC;
  background: rgba(0, 196, 204, 0.1);
}

.h-panel__body {
  padding: var(--h-space-6);
}

/* Form Grid */
.h-form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--h-space-5);
}

.h-form-group {
  display: flex;
  flex-direction: column;
  gap: var(--h-space-2);
}

.h-form-group--full {
  grid-column: span 2;
}

.h-form-group label {
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  color: rgba(220, 230, 255, 0.9);
}

.h-form-group input,
.h-form-group select,
.h-form-group textarea {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(100, 180, 255, 0.15);
  border-radius: var(--h-radius-md);
  color: #FFFFFF;
  font-size: var(--h-font-size-sm);
  transition: all 0.3s ease;
}

.h-form-group input::placeholder,
.h-form-group textarea::placeholder {
  color: rgba(180, 210, 255, 0.4);
}

.h-form-group input:focus,
.h-form-group select:focus,
.h-form-group textarea:focus {
  outline: none;
  border-color: rgba(0, 125, 255, 0.5);
  box-shadow: 0 0 20px rgba(0, 125, 255, 0.2);
  background: rgba(255, 255, 255, 0.08);
}

.h-form-group select option {
  background: #1a1f35;
  color: #FFFFFF;
}

/* Empty State */
.h-empty {
  text-align: center;
  padding: var(--h-space-12) var(--h-space-6);
}

.h-empty__icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--h-space-4);
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--h-font-size-xl);
  color: rgba(180, 210, 255, 0.5);
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.h-empty__text {
  color: rgba(180, 210, 255, 0.6);
  margin-bottom: var(--h-space-4);
}

.h-empty__action {
  color: #00C4CC;
  font-weight: var(--h-font-weight-medium);
  transition: all 0.3s ease;
}

.h-empty__action:hover {
  color: #00E5E5;
  text-shadow: 0 0 10px rgba(0, 196, 204, 0.5);
}

/* List */
.h-list {
  display: flex;
  flex-direction: column;
  gap: var(--h-space-4);
}

/* Application Card */
.h-application-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--h-space-5);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(100, 180, 255, 0.1);
  border-radius: var(--h-radius-lg);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.h-application-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(0,125,255,0.08), transparent);
  transition: left 0.6s ease;
}

.h-application-card:hover::before {
  left: 150%;
}

.h-application-card:hover {
  border-color: rgba(0, 125, 255, 0.4);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.15);
  transform: translateX(4px);
  background: rgba(255, 255, 255, 0.05);
}

.h-application-card__title {
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-semibold);
  color: #FFFFFF;
  margin-bottom: var(--h-space-2);
}

.h-application-card__meta {
  display: flex;
  gap: var(--h-space-4);
  font-size: var(--h-font-size-sm);
  color: rgba(180, 210, 255, 0.7);
  margin-bottom: var(--h-space-2);
}

.h-application-card__salary {
  color: #FF9500;
  font-weight: var(--h-font-weight-medium);
}

.h-application-card__time {
  font-size: var(--h-font-size-xs);
  color: rgba(180, 210, 255, 0.5);
}

.h-application-card__status {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--h-space-2);
}

/* Status Badge */
.h-status-badge {
  padding: var(--h-space-1) var(--h-space-3);
  font-size: var(--h-font-size-xs);
  font-weight: var(--h-font-weight-medium);
  border-radius: var(--h-radius-full);
}

.h-status-badge--submitted { background: rgba(0, 125, 255, 0.1); color: var(--h-primary); }
.h-status-badge--viewed { background: rgba(0, 196, 204, 0.1); color: var(--h-secondary); }
.h-status-badge--interview { background: rgba(255, 195, 0, 0.1); color: var(--h-accent-yellow); }
.h-status-badge--offer { background: rgba(0, 181, 120, 0.1); color: var(--h-accent-green); }
.h-status-badge--rejected { background: rgba(250, 81, 81, 0.1); color: var(--h-accent-red); }

.h-link-btn {
  font-size: var(--h-font-size-xs);
  color: rgba(180, 210, 255, 0.6);
  transition: all 0.3s ease;
}

.h-link-btn:hover {
  color: #00C4CC;
}

/* Favorite Card */
.h-favorite-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--h-space-5);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(100, 180, 255, 0.1);
  border-radius: var(--h-radius-lg);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.h-favorite-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,195,0,0.08), transparent);
  transition: left 0.6s ease;
}

.h-favorite-card:hover::before {
  left: 150%;
}

.h-favorite-card:hover {
  border-color: rgba(255, 195, 0, 0.4);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(255,195,0,0.15);
  transform: translateX(4px);
  background: rgba(255, 255, 255, 0.05);
}

.h-favorite-card__title {
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-semibold);
  color: #FFFFFF;
  margin-bottom: var(--h-space-2);
}

.h-favorite-card__meta {
  display: flex;
  gap: var(--h-space-3);
  font-size: var(--h-font-size-sm);
  color: rgba(180, 210, 255, 0.7);
  margin-bottom: var(--h-space-2);
}

.h-favorite-card__salary {
  color: #FF9500;
}

.h-favorite-card__tags {
  display: flex;
  gap: var(--h-space-2);
}

.h-mini-tag {
  padding: 2px var(--h-space-2);
  background: rgba(255, 255, 255, 0.08);
  color: rgba(180, 210, 255, 0.7);
  font-size: 11px;
  border-radius: var(--h-radius-sm);
  border: 1px solid rgba(100, 180, 255, 0.1);
}

.h-favorite-card__actions {
  display: flex;
  flex-direction: column;
  gap: var(--h-space-2);
}

/* Invite Card */
.h-invite-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(100, 180, 255, 0.1);
  border-radius: var(--h-radius-lg);
  overflow: hidden;
  transition: all 0.3s ease;
}

.h-invite-card:hover {
  border-color: rgba(100, 180, 255, 0.25);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.1);
}

.h-invite-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--h-space-4) var(--h-space-5);
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
}

.h-invite-card__header h4 {
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-semibold);
  color: #FFFFFF;
}

.h-invite-card__time {
  font-size: var(--h-font-size-xs);
  color: rgba(180, 210, 255, 0.5);
}

.h-invite-card__body {
  padding: var(--h-space-5);
}

.h-invite-card__body p {
  font-size: var(--h-font-size-sm);
  color: rgba(180, 210, 255, 0.8);
  margin-bottom: var(--h-space-2);
}

.h-invite-card__body p strong {
  color: rgba(220, 230, 255, 0.9);
}

.h-invite-card__footer {
  display: flex;
  gap: var(--h-space-3);
  padding: var(--h-space-4) var(--h-space-5);
  border-top: 1px solid rgba(100, 180, 255, 0.1);
  background: rgba(255, 255, 255, 0.02);
}

/* Buttons */
.h-btn-primary {
  padding: var(--h-space-2) var(--h-space-4);
  background: var(--h-primary-gradient);
  color: var(--h-text-inverse);
  font-size: var(--h-font-size-sm);
  border-radius: var(--h-radius-sm);
  transition: all var(--h-duration-fast) var(--h-ease-out);
  position: relative;
  overflow: hidden;
}

.h-btn-primary::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.4s ease;
}

.h-btn-primary:hover::before {
  left: 100%;
}

.h-btn-primary:hover {
  box-shadow: 0 4px 15px rgba(0, 125, 255, 0.4);
  transform: translateY(-2px);
}

.h-btn-outline {
  padding: var(--h-space-2) var(--h-space-4);
  border: 1px solid rgba(100, 180, 255, 0.3);
  color: rgba(180, 210, 255, 0.8);
  font-size: var(--h-font-size-sm);
  border-radius: var(--h-radius-sm);
  background: transparent;
  transition: all 0.3s ease;
}

.h-btn-outline:hover {
  border-color: rgba(0, 196, 204, 0.5);
  color: #00C4CC;
  background: rgba(0, 196, 204, 0.1);
}

/* Status Text */
.h-status-text {
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
}

.h-status-text--success { color: var(--h-accent-green); }
.h-status-text--error { color: var(--h-accent-red); }

/* Message */
.h-message {
  margin-top: var(--h-space-4);
  padding: var(--h-space-3) var(--h-space-4);
  border-radius: var(--h-radius-md);
  font-size: var(--h-font-size-sm);
}

.h-message--success {
  background: rgba(0, 181, 120, 0.1);
  color: var(--h-accent-green);
}

.h-message--error {
  background: rgba(250, 81, 81, 0.1);
  color: var(--h-accent-red);
}

/* Responsive */
@media (max-width: 768px) {
  .h-profile-content {
    flex-direction: column;
  }
  
  .h-sidebar {
    width: 100%;
    position: static;
  }
  
  .h-sidebar__menu {
    flex-direction: row;
    overflow-x: auto;
    gap: var(--h-space-2);
    padding-bottom: var(--h-space-2);
  }
  
  .h-sidebar__item {
    flex-shrink: 0;
    padding: var(--h-space-2) var(--h-space-3);
  }
  
  .h-sidebar__text {
    display: none;
  }
  
  .h-form-grid {
    grid-template-columns: 1fr;
  }
  
  .h-form-group--full {
    grid-column: span 1;
  }
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--h-duration-normal) var(--h-ease-out);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
