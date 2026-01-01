import { createRouter, createWebHistory } from 'vue-router';
import HomePage from './pages/HomePage.vue';
import LoginPage from './pages/LoginPage.vue';
import JobSeekerPage from './pages/JobSeekerPage.vue';
import JobListPage from './pages/JobListPage.vue';
import JobDetailPage from './pages/JobDetailPage.vue';
import CompanyListPage from './pages/CompanyListPage.vue';
import EnterpriseDashboard from './pages/EnterpriseDashboard.vue';
import PublicInfoPage from './pages/PublicInfoPage.vue';
import AdminPage from './pages/AdminPage.vue';

const routes = [
  { path: '/', component: HomePage, meta: { title: '首页' } },
  { path: '/login', component: LoginPage, meta: { title: '登录' } },
  { path: '/jobs', component: JobListPage, meta: { title: '职位' } },
  { path: '/job/:id', component: JobDetailPage, meta: { title: '职位详情' } },
  { path: '/profile', component: JobSeekerPage, meta: { title: '个人中心', roles: ['job-seeker'] } },
  { path: '/job-seeker', redirect: '/profile' }, // 兼容旧路径
  { path: '/companies', component: CompanyListPage, meta: { title: '公司' } },
  { path: '/company', redirect: '/companies' }, // 兼容旧路径，重定向到公司列表
  { path: '/enterprise-dashboard', component: EnterpriseDashboard, meta: { title: '企业中心', roles: ['enterprise'] } },
  { path: '/enterprise', redirect: '/enterprise-dashboard' }, // 兼容旧路径
  { path: '/public', component: PublicInfoPage },
  { path: '/admin', component: AdminPage, meta: { roles: ['admin'] } }
];

const router = createRouter({
  history: createWebHistory('/ui/'),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // 如果有保存的位置（比如浏览器后退），恢复到那个位置
    if (savedPosition) {
      return savedPosition;
    }
    // 如果有锚点，滚动到锚点
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' };
    }
    // 否则滚动到页面顶部
    return { top: 0, behavior: 'smooth' };
  }
});

router.beforeEach((to, from, next) => {
  const authRaw = localStorage.getItem('auth');
  const auth = authRaw ? JSON.parse(authRaw) : null;
  // 受限路由校验
  if (to.meta && to.meta.roles) {
    if (!auth || !auth.role || !to.meta.roles.includes(auth.role)) {
      return next({ path: '/login' });
    }
  }
  // 未登录访问登录页以外的页面时，引导到登录
  if (!auth && to.path !== '/login' && to.meta && to.meta.roles) {
    return next({ path: '/login' });
  }
  return next();
});

router.afterEach((to) => {
  const baseTitle = '招聘天地';
  if (to.meta && to.meta.title) {
    document.title = `${to.meta.title} - ${baseTitle}`;
  } else {
    document.title = baseTitle;
  }
});

export default router;
