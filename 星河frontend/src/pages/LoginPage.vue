<template>
  <div class="h-login-page">
    <div class="h-login-container animate-scaleIn">
      <!-- Header -->
      <div class="h-login-header">
        <div class="h-login-logo">
          <span class="h-login-logo__icon">
            <span class="h-login-logo__icon-inner"></span>
          </span>
          <span class="h-login-logo__text">招聘天地</span>
        </div>
        <p class="h-login-subtitle">
          <span class="typing-effect">连接人才与机遇</span>
        </p>
      </div>

      <!-- Tab Switcher -->
      <div class="h-login-tabs">
        <button 
          :class="['h-login-tab', { active: activeTab === 'login' }]" 
          @click="activeTab = 'login'"
        >
          登录
        </button>
        <button 
          :class="['h-login-tab', { active: activeTab === 'register' }]" 
          @click="activeTab = 'register'"
        >
          注册
        </button>
        <div class="h-login-tabs__indicator" :class="{ 'is-register': activeTab === 'register' }"></div>
      </div>

      <!-- Login Form -->
      <Transition name="fade" mode="out-in">
        <form v-if="activeTab === 'login'" key="login" @submit.prevent="login" class="h-login-form">
          <div class="h-form-group">
            <label class="h-form-label">用户类型</label>
            <select v-model="role" class="h-form-select">
              <option value="job-seeker">个人求职者</option>
              <option value="enterprise">企业用户</option>
              <option value="admin">系统管理员</option>
            </select>
          </div>

          <div class="h-form-group">
            <label class="h-form-label">用户名</label>
            <input v-model="username" type="text" class="h-form-input" placeholder="请输入用户名" required />
          </div>

          <div class="h-form-group">
            <label class="h-form-label">密码</label>
            <input v-model="password" type="password" class="h-form-input" placeholder="请输入密码" required />
          </div>

          <button type="submit" class="h-login-btn glow-button" :disabled="loading">
            <span v-if="loading" class="h-login-btn__spinner"></span>
            <span class="h-login-btn__text">{{ loading ? '登录中...' : '登录' }}</span>
            <span class="h-login-btn__shine"></span>
          </button>
        </form>

        <!-- Register Form -->
        <form v-else key="register" @submit.prevent="register" class="h-login-form">
          <div class="h-form-group">
            <label class="h-form-label">用户类型</label>
            <select v-model="registerRole" class="h-form-select">
              <option value="job-seeker">个人求职者</option>
              <option value="enterprise">企业用户</option>
              <option value="admin">系统管理员</option>
            </select>
          </div>

          <!-- Job Seeker Fields -->
          <div v-if="registerRole === 'job-seeker'" class="h-form-group">
            <label class="h-form-label">姓名</label>
            <input v-model="registerName" type="text" class="h-form-input" placeholder="请输入真实姓名" required />
          </div>

          <!-- Enterprise Fields -->
          <template v-if="registerRole === 'enterprise'">
            <div class="h-form-group">
              <label class="h-form-label">企业名称</label>
              <input v-model="enterpriseForm.companyName" type="text" class="h-form-input" placeholder="请输入企业名称" required />
            </div>
            <div class="h-form-row">
              <div class="h-form-group">
                <label class="h-form-label">行业</label>
                <input v-model="enterpriseForm.industry" type="text" class="h-form-input" placeholder="请输入行业" />
              </div>
              <div class="h-form-group">
                <label class="h-form-label">地址</label>
                <input v-model="enterpriseForm.address" type="text" class="h-form-input" placeholder="请输入地址" />
              </div>
            </div>
          </template>

          <div class="h-form-group">
            <label class="h-form-label">用户名</label>
            <input v-model="registerUsername" type="text" class="h-form-input" placeholder="请输入用户名" required />
          </div>

          <div class="h-form-group">
            <label class="h-form-label">密码</label>
            <input v-model="registerPassword" type="password" class="h-form-input" placeholder="请输入密码" required />
          </div>

          <button type="submit" class="h-login-btn h-login-btn--success glow-button" :disabled="registerLoading">
            <span v-if="registerLoading" class="h-login-btn__spinner"></span>
            <span class="h-login-btn__text">{{ registerLoading ? '注册中...' : '注册' }}</span>
            <span class="h-login-btn__shine"></span>
          </button>
        </form>
      </Transition>

      <!-- Messages -->
      <Transition name="fade">
        <div v-if="result" class="h-login-message h-login-message--error">
          {{ result }}
        </div>
      </Transition>
      <Transition name="fade">
        <div v-if="registerResult" class="h-login-message h-login-message--success">
          {{ registerResult }}
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { api } from '../components/api';
import { useRouter } from 'vue-router';

const router = useRouter();

const activeTab = ref('login');
const role = ref('job-seeker');
const username = ref('');
const password = ref('');
const result = ref('');
const loading = ref(false);

const registerRole = ref('job-seeker');
const registerUsername = ref('');
const registerPassword = ref('');
const registerName = ref('');
const registerResult = ref('');
const registerLoading = ref(false);
const enterpriseForm = ref({ companyName: '', industry: '', address: '' });

const endpointMap = {
  'job-seeker': '/api/job-seekers/login',
  enterprise: '/api/enterprise/login',
  admin: '/api/admin/login'
};

const redirectMap = {
  'job-seeker': '/profile',
  enterprise: '/enterprise-dashboard',
  admin: '/admin'
};

// Check if already logged in
if (localStorage.getItem('auth')) {
  try {
    const auth = JSON.parse(localStorage.getItem('auth'));
    if (auth?.role && redirectMap[auth.role]) {
      router.replace(redirectMap[auth.role]);
    }
  } catch (e) {}
}

async function login() {
  result.value = '';
  if (!username.value || !password.value) {
    result.value = '请输入用户名和密码';
    return;
  }

  loading.value = true;
  try {
    const data = await api(endpointMap[role.value], {
      method: 'POST',
      body: JSON.stringify({ username: username.value, password: password.value })
    });

    const token = typeof data === 'string' ? data : (data?.token || data);
    localStorage.setItem('auth', JSON.stringify({
      role: role.value,
      username: username.value,
      token: token
    }));
    
    router.replace(redirectMap[role.value]);
  } catch (error) {
    result.value = error.message || '登录失败，请检查用户名和密码';
  } finally {
    loading.value = false;
  }
}

async function register() {
  registerResult.value = '';
  result.value = '';
  
  if (!registerUsername.value || !registerPassword.value) {
    result.value = '请输入用户名和密码';
    return;
  }

  registerLoading.value = true;
  try {
    if (registerRole.value === 'job-seeker') {
      if (!registerName.value) {
        result.value = '请输入姓名';
        registerLoading.value = false;
        return;
      }
      await api('/api/job-seekers/register', {
        method: 'POST',
        body: JSON.stringify({
          username: registerUsername.value,
          password: registerPassword.value,
          name: registerName.value
        })
      });
    } else if (registerRole.value === 'enterprise') {
      if (!enterpriseForm.value.companyName) {
        result.value = '请输入企业名称';
        registerLoading.value = false;
        return;
      }
      await api('/api/enterprise/register', {
        method: 'POST',
        body: JSON.stringify({
          companyName: enterpriseForm.value.companyName,
          industry: enterpriseForm.value.industry,
          address: enterpriseForm.value.address,
          username: registerUsername.value,
          password: registerPassword.value
        })
      });
    } else {
      await api('/api/admin/register', {
        method: 'POST',
        body: JSON.stringify({
          username: registerUsername.value,
          password: registerPassword.value
        })
      });
    }

    registerResult.value = '注册成功！请使用账号密码登录';
    registerUsername.value = '';
    registerPassword.value = '';
    registerName.value = '';
    enterpriseForm.value = { companyName: '', industry: '', address: '' };
    
    setTimeout(() => {
      activeTab.value = 'login';
      registerResult.value = '';
    }, 2000);
  } catch (error) {
    result.value = error.message || '注册失败，请重试';
  } finally {
    registerLoading.value = false;
  }
}
</script>

<style scoped>
.h-login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--h-space-6);
  position: relative;
}

/* 登录容器 */
.h-login-container {
  width: 100%;
  max-width: 440px;
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: var(--h-radius-2xl);
  padding: var(--h-space-10);
  box-shadow: 
    0 25px 50px rgba(0,0,0,0.3),
    inset 0 1px 0 rgba(255,255,255,0.1);
  position: relative;
  overflow: hidden;
}

.h-login-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
  animation: containerShine 5s ease-in-out infinite;
}

@keyframes containerShine {
  0%, 100% { left: -100%; }
  50% { left: 100%; }
}

/* Header */
.h-login-header {
  text-align: center;
  margin-bottom: var(--h-space-8);
}

.h-login-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--h-space-3);
  margin-bottom: var(--h-space-3);
}

.h-login-logo__icon {
  width: 48px;
  height: 48px;
  background: var(--h-primary-gradient);
  border-radius: var(--h-radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  animation: iconPulse 3s ease-in-out infinite;
}

@keyframes iconPulse {
  0%, 100% { box-shadow: 0 0 20px rgba(0,125,255,0.3); }
  50% { box-shadow: 0 0 40px rgba(0,125,255,0.5); }
}

.h-login-logo__icon-inner {
  width: 24px;
  height: 24px;
  border: 3px solid white;
  border-radius: 50%;
  position: relative;
}

.h-login-logo__icon-inner::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 50%;
}

.h-login-logo__text {
  font-size: var(--h-font-size-2xl);
  font-weight: var(--h-font-weight-bold);
  color: #fff;
  text-shadow: 
    0 0 10px rgba(255, 255, 255, 0.8),
    0 0 20px rgba(255, 255, 255, 0.6),
    0 0 30px rgba(255, 255, 255, 0.4),
    0 0 40px rgba(200, 220, 255, 0.3),
    0 0 60px rgba(150, 200, 255, 0.2);
  animation: whiteGlow 2s ease-in-out infinite alternate;
  letter-spacing: 2px;
}

@keyframes whiteGlow {
  0% {
    text-shadow: 
      0 0 10px rgba(255, 255, 255, 0.8),
      0 0 20px rgba(255, 255, 255, 0.6),
      0 0 30px rgba(255, 255, 255, 0.4),
      0 0 40px rgba(200, 220, 255, 0.3),
      0 0 60px rgba(150, 200, 255, 0.2);
  }
  100% {
    text-shadow: 
      0 0 15px rgba(255, 255, 255, 1),
      0 0 30px rgba(255, 255, 255, 0.8),
      0 0 45px rgba(255, 255, 255, 0.6),
      0 0 60px rgba(200, 220, 255, 0.5),
      0 0 80px rgba(150, 200, 255, 0.4);
  }
}

.h-login-subtitle {
  color: rgba(255,255,255,0.7);
  font-size: var(--h-font-size-base);
}

.typing-effect {
  display: inline-block;
  border-right: 2px solid rgba(255,255,255,0.5);
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  50% { border-color: transparent; }
}

/* Tabs */
.h-login-tabs {
  display: flex;
  position: relative;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: var(--h-radius-lg);
  padding: 4px;
  margin-bottom: var(--h-space-6);
}

.h-login-tab {
  flex: 1;
  padding: var(--h-space-3) 0;
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-medium);
  color: rgba(255,255,255,0.6);
  border-radius: var(--h-radius-md);
  transition: all 0.3s ease;
  z-index: 1;
}

.h-login-tab:hover {
  color: rgba(255,255,255,0.9);
}

.h-login-tab.active {
  color: white;
}

.h-login-tabs__indicator {
  position: absolute;
  top: 4px;
  left: 4px;
  width: calc(50% - 4px);
  height: calc(100% - 8px);
  background: var(--h-primary-gradient);
  border-radius: var(--h-radius-md);
  transition: transform 0.4s var(--h-ease-spring);
  box-shadow: 0 4px 15px rgba(0,125,255,0.4);
}

.h-login-tabs__indicator.is-register {
  transform: translateX(100%);
}

/* Form */
.h-login-form {
  display: flex;
  flex-direction: column;
  gap: var(--h-space-5);
}

.h-form-group {
  display: flex;
  flex-direction: column;
  gap: var(--h-space-2);
}

.h-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--h-space-4);
}

.h-form-label {
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  color: rgba(255,255,255,0.8);
}

.h-form-input,
.h-form-select {
  height: 52px;
  padding: 0 var(--h-space-4);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: var(--h-radius-md);
  font-size: var(--h-font-size-base);
  color: white;
  background: rgba(255,255,255,0.05);
  transition: all 0.3s ease;
}

.h-form-input::placeholder {
  color: rgba(255,255,255,0.4);
}

.h-form-input:focus,
.h-form-select:focus {
  border-color: var(--h-primary);
  background: rgba(0,125,255,0.1);
  box-shadow: 0 0 20px rgba(0,125,255,0.2);
  outline: none;
}

.h-form-select {
  cursor: pointer;
}

.h-form-select option {
  background: #1a1a2e;
  color: white;
}

/* Button */
.h-login-btn {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--h-space-2);
  background: var(--h-primary-gradient);
  color: white;
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-semibold);
  border-radius: var(--h-radius-lg);
  margin-top: var(--h-space-2);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.h-login-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0,125,255,0.4);
}

.h-login-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.h-login-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.h-login-btn--success {
  background: linear-gradient(135deg, var(--h-accent-green) 0%, #00D68F 100%);
}

.h-login-btn--success:hover:not(:disabled) {
  box-shadow: 0 10px 30px rgba(0,181,120,0.4);
}

.h-login-btn__shine {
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

.h-login-btn__spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

/* Messages */
.h-login-message {
  margin-top: var(--h-space-4);
  padding: var(--h-space-3) var(--h-space-4);
  border-radius: var(--h-radius-md);
  font-size: var(--h-font-size-sm);
  text-align: center;
  backdrop-filter: blur(10px);
}

.h-login-message--error {
  background: rgba(250, 81, 81, 0.15);
  color: #ff6b6b;
  border: 1px solid rgba(250, 81, 81, 0.3);
}

.h-login-message--success {
  background: rgba(0, 181, 120, 0.15);
  color: #00d68f;
  border: 1px solid rgba(0, 181, 120, 0.3);
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Responsive */
@media (max-width: 480px) {
  .h-login-container {
    padding: var(--h-space-6);
  }
  
  .h-form-row {
    grid-template-columns: 1fr;
  }
}
</style>
