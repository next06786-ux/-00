<template>
  <header class="h-navbar" :class="{ 'h-navbar--scrolled': isScrolled }">
    <div class="shell h-navbar__container">
      <!-- Logo -->
      <RouterLink to="/" class="h-navbar__logo">
        <span class="h-navbar__logo-icon"></span>
        <span class="h-navbar__logo-text">招聘天地</span>
      </RouterLink>
      
      <!-- Navigation Links (Desktop) -->
      <nav class="h-navbar__nav">
        <RouterLink v-if="auth?.role === 'enterprise'" to="/enterprise-dashboard" class="h-navbar__link" active-class="active">
          企业中心
        </RouterLink>
        <RouterLink v-else to="/" class="h-navbar__link" active-class="active">首页</RouterLink>
        <RouterLink to="/jobs" class="h-navbar__link" active-class="active">职位</RouterLink>
        <RouterLink to="/companies" class="h-navbar__link" active-class="active">公司</RouterLink>
        <RouterLink to="/public" class="h-navbar__link" active-class="active">公共信息</RouterLink>
      </nav>

      <!-- Actions -->
      <div class="h-navbar__actions">
        <!-- Theme Toggle -->
        <button class="h-navbar__theme-toggle" @click="toggleTheme" :title="isDark ? '切换到浅色模式' : '切换到深色模式'">
          <svg v-if="isDark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </button>

        <!-- User Menu (Logged In) -->
        <template v-if="auth">
          <div class="h-navbar__user">
            <div class="h-navbar__avatar">
              <img src="https://img.bosszhipin.com/beijin/mcs/useravatar/20190123/20190123164920_1548233360697_avatar_unknown.png" alt="头像" />
            </div>
            <div class="h-navbar__user-info">
              <span class="h-navbar__badge">{{ roleLabel[auth.role] || auth.role }}</span>
              <span class="h-navbar__username">{{ auth.username || auth.name }}</span>
            </div>
            <button class="h-navbar__logout" @click="logout">退出</button>
            <RouterLink v-if="auth.role === 'admin'" to="/admin" class="h-navbar__action-btn">后台管理</RouterLink>
            <RouterLink v-else-if="auth.role === 'enterprise'" to="/enterprise-dashboard" class="h-navbar__action-btn">企业中心</RouterLink>
            <RouterLink v-else-if="auth.role === 'job-seeker'" to="/profile" class="h-navbar__action-btn">个人中心</RouterLink>
          </div>
        </template>

        <!-- Auth Buttons (Not Logged In) -->
        <template v-else>
          <div class="h-navbar__auth">
            <RouterLink to="/login" class="h-navbar__auth-link">上传简历</RouterLink>
            <RouterLink to="/login" class="h-navbar__auth-link">我要找工作</RouterLink>
            <RouterLink to="/login" class="h-navbar__auth-link">我要招聘</RouterLink>
            <span class="h-navbar__divider">|</span>
            <RouterLink to="/login" class="h-navbar__login-btn">登录 / 注册</RouterLink>
          </div>
        </template>

        <!-- Mobile Menu Toggle -->
        <button class="h-navbar__menu-toggle" @click="toggleMobileMenu">
          <span class="h-navbar__menu-icon" :class="{ 'is-open': isMobileMenuOpen }"></span>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition name="slide">
      <div v-if="isMobileMenuOpen" class="h-navbar__mobile-menu">
        <nav class="h-navbar__mobile-nav">
          <RouterLink v-if="auth?.role === 'enterprise'" to="/enterprise-dashboard" @click="closeMobileMenu">企业中心</RouterLink>
          <RouterLink v-else to="/" @click="closeMobileMenu">首页</RouterLink>
          <RouterLink to="/jobs" @click="closeMobileMenu">职位</RouterLink>
          <RouterLink to="/companies" @click="closeMobileMenu">公司</RouterLink>
          <RouterLink to="/public" @click="closeMobileMenu">公共信息</RouterLink>
          <template v-if="auth">
            <RouterLink v-if="auth.role === 'admin'" to="/admin" @click="closeMobileMenu">后台管理</RouterLink>
            <RouterLink v-else-if="auth.role === 'enterprise'" to="/enterprise-dashboard" @click="closeMobileMenu">企业中心</RouterLink>
            <RouterLink v-else to="/profile" @click="closeMobileMenu">个人中心</RouterLink>
            <a @click="logout">退出登录</a>
          </template>
          <template v-else>
            <RouterLink to="/login" @click="closeMobileMenu">登录 / 注册</RouterLink>
          </template>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useTheme } from '../composables/useTheme';

const router = useRouter();
const route = useRoute();
const { isDark, toggleTheme } = useTheme();

const auth = ref(null);
const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

const roleLabel = {
  'job-seeker': '求职者',
  'enterprise': '招聘者',
  'admin': '管理员'
};

function loadAuth() {
  try {
    const raw = localStorage.getItem('auth');
    auth.value = raw ? JSON.parse(raw) : null;
  } catch (e) {
    auth.value = null;
  }
}

function logout() {
  localStorage.removeItem('auth');
  loadAuth();
  closeMobileMenu();
  router.push('/login');
}

function handleScroll() {
  isScrolled.value = window.scrollY > 10;
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false;
}

onMounted(() => {
  loadAuth();
  window.addEventListener('scroll', handleScroll);
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

watch(() => route.path, loadAuth);
</script>

<style scoped>
.h-navbar {
  position: sticky;
  top: 0;
  z-index: var(--h-z-sticky);
  height: 64px;
  background: rgba(10, 15, 30, 0.75);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-bottom: 1px solid rgba(100, 180, 255, 0.15);
  transition: all var(--h-duration-normal) var(--h-ease-out);
}

.h-navbar--scrolled {
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0, 125, 255, 0.1);
  background: rgba(10, 15, 30, 0.9);
}

.h-navbar__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

/* Logo */
.h-navbar__logo {
  display: flex;
  align-items: center;
  gap: var(--h-space-2);
  text-decoration: none;
}

.h-navbar__logo-icon {
  width: 32px;
  height: 32px;
  background: var(--h-primary-gradient);
  border-radius: var(--h-radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 15px rgba(0, 125, 255, 0.3);
  transition: all 0.3s ease;
}

.h-navbar__logo:hover .h-navbar__logo-icon {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(0, 125, 255, 0.4);
}

.h-navbar__logo-icon::before {
  content: 'O';
  color: white;
  font-size: 18px;
  font-weight: bold;
}

.h-navbar__logo-text {
  font-size: var(--h-font-size-xl);
  font-weight: var(--h-font-weight-bold);
  background: var(--h-primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.h-navbar__logo-sub {
  font-size: var(--h-font-size-sm);
  color: rgba(180, 200, 255, 0.7);
  margin-left: var(--h-space-1);
}

/* Navigation */
.h-navbar__nav {
  display: none;
  align-items: center;
  gap: var(--h-space-6);
  margin-left: var(--h-space-10);
  flex: 1;
}

@media (min-width: 1024px) {
  .h-navbar__nav {
    display: flex;
  }
}

.h-navbar__link {
  position: relative;
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  color: rgba(200, 220, 255, 0.85);
  padding: var(--h-space-2) 0;
  transition: color var(--h-duration-fast) var(--h-ease-out);
}

.h-navbar__link:hover,
.h-navbar__link.active {
  color: #60a5fa;
}

.h-navbar__link.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--h-primary-gradient);
  border-radius: 1px;
  box-shadow: 0 0 10px rgba(0, 125, 255, 0.5);
}

/* Actions */
.h-navbar__actions {
  display: flex;
  align-items: center;
  gap: var(--h-space-4);
}

/* Theme Toggle */
.h-navbar__theme-toggle {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--h-radius-full);
  background: rgba(100, 150, 255, 0.15);
  color: rgba(180, 210, 255, 0.9);
  font-size: 18px;
  transition: all var(--h-duration-fast) var(--h-ease-out);
  position: relative;
  overflow: hidden;
}

.h-navbar__theme-toggle::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--h-primary-gradient);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.h-navbar__theme-toggle:hover {
  background: rgba(100, 150, 255, 0.25);
  transform: rotate(15deg) scale(1.05);
}

.h-navbar__theme-toggle:hover::before {
  opacity: 0.2;
}

/* User */
.h-navbar__user {
  display: none;
  align-items: center;
  gap: var(--h-space-3);
}

@media (min-width: 768px) {
  .h-navbar__user {
    display: flex;
  }
}

.h-navbar__avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: var(--h-shadow-soft);
  border: 2px solid var(--h-bg-secondary);
}

.h-navbar__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.h-navbar__user-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.h-navbar__badge {
  font-size: 10px;
  padding: 2px 6px;
  background: rgba(0, 125, 255, 0.1);
  color: var(--h-primary);
  border-radius: var(--h-radius-full);
}

.h-navbar__username {
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  color: rgba(220, 230, 255, 0.95);
}

.h-navbar__logout {
  font-size: var(--h-font-size-xs);
  color: rgba(180, 200, 255, 0.6);
  padding: var(--h-space-1) var(--h-space-2);
}

.h-navbar__logout:hover {
  color: var(--h-accent-red);
}

.h-navbar__action-btn {
  padding: var(--h-space-2) var(--h-space-4);
  background: var(--h-primary-gradient);
  color: var(--h-text-inverse);
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  border-radius: var(--h-radius-sm);
  transition: all var(--h-duration-fast) var(--h-ease-out);
  position: relative;
  overflow: hidden;
}

.h-navbar__action-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s ease;
}

.h-navbar__action-btn:hover::before {
  left: 100%;
}

.h-navbar__action-btn:hover {
  box-shadow: 0 4px 15px rgba(0, 125, 255, 0.4);
  color: var(--h-text-inverse);
  transform: translateY(-2px);
}

/* Auth */
.h-navbar__auth {
  display: none;
  align-items: center;
  gap: var(--h-space-4);
}

@media (min-width: 768px) {
  .h-navbar__auth {
    display: flex;
  }
}

.h-navbar__auth-link {
  font-size: var(--h-font-size-sm);
  color: rgba(180, 210, 255, 0.8);
}

.h-navbar__auth-link:hover {
  color: #60a5fa;
}

.h-navbar__divider {
  color: rgba(100, 150, 255, 0.3);
}

.h-navbar__login-btn {
  padding: var(--h-space-2) var(--h-space-4);
  border: 1px solid rgba(100, 180, 255, 0.5);
  color: #60a5fa;
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  border-radius: var(--h-radius-sm);
  transition: all var(--h-duration-fast) var(--h-ease-out);
  position: relative;
  overflow: hidden;
}

.h-navbar__login-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 100%;
  background: linear-gradient(135deg, #007dff, #00c4cc);
  transition: width 0.3s ease;
  z-index: -1;
}

.h-navbar__login-btn:hover {
  color: white;
  border-color: transparent;
  box-shadow: 0 4px 20px rgba(0, 125, 255, 0.4);
}

.h-navbar__login-btn:hover::before {
  width: 100%;
}

/* Mobile Menu Toggle */
.h-navbar__menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--h-radius-sm);
}

@media (min-width: 1024px) {
  .h-navbar__menu-toggle {
    display: none;
  }
}

.h-navbar__menu-icon {
  position: relative;
  width: 20px;
  height: 2px;
  background: rgba(200, 220, 255, 0.9);
  border-radius: 1px;
  transition: all var(--h-duration-fast) var(--h-ease-out);
}

.h-navbar__menu-icon::before,
.h-navbar__menu-icon::after {
  content: '';
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: rgba(200, 220, 255, 0.9);
  border-radius: 1px;
  transition: all var(--h-duration-fast) var(--h-ease-out);
}

.h-navbar__menu-icon::before {
  top: -6px;
}

.h-navbar__menu-icon::after {
  bottom: -6px;
}

.h-navbar__menu-icon.is-open {
  background: transparent;
}

.h-navbar__menu-icon.is-open::before {
  top: 0;
  transform: rotate(45deg);
}

.h-navbar__menu-icon.is-open::after {
  bottom: 0;
  transform: rotate(-45deg);
}

/* Mobile Menu */
.h-navbar__mobile-menu {
  position: absolute;
  top: 64px;
  left: 0;
  right: 0;
  background: rgba(10, 15, 30, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(100, 180, 255, 0.15);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  padding: var(--h-space-4);
}

.h-navbar__mobile-nav {
  display: flex;
  flex-direction: column;
  gap: var(--h-space-2);
}

.h-navbar__mobile-nav a {
  display: block;
  padding: var(--h-space-3) var(--h-space-4);
  font-size: var(--h-font-size-base);
  color: rgba(200, 220, 255, 0.9);
  border-radius: var(--h-radius-sm);
  transition: all var(--h-duration-fast) var(--h-ease-out);
}

.h-navbar__mobile-nav a:hover {
  background: rgba(100, 150, 255, 0.15);
  color: #60a5fa;
}

/* Slide Transition */
.slide-enter-active,
.slide-leave-active {
  transition: all var(--h-duration-normal) var(--h-ease-out);
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
