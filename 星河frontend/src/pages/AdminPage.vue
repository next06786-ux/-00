<template>
  <section class="admin-page">
    <div class="shell">
      <div class="admin-hero">
        <div>
          <p class="eyebrow">后台管理中心</p>
          <h2>后台管理</h2>
          <p class="muted">统一管理企业、个人与内容发布。</p>
        </div>
        <div class="hero-actions" v-if="isAdmin">
          <button class="btn-outline" :disabled="busy" @click="loadCompanies">刷新企业</button>
          <button class="btn-outline" :disabled="busy" @click="loadJobSeekers">刷新个人</button>
        </div>
      </div>

      <p v-if="warning" class="alert warning">{{ warning }}</p>
      <p v-if="busy" class="alert loading">正在处理，请稍候…</p>

      <div class="metrics">
        <div class="metric-card">
          <div class="metric-value">{{ companiesTable.length || '-' }}</div>
          <div class="metric-label">企业数量</div>
        </div>
        <div class="metric-card">
          <div class="metric-value">{{ jobSeekersTable.length || '-' }}</div>
          <div class="metric-label">个人数量</div>
        </div>
      </div>

      <div v-if="!isAdmin" class="login-grid">
        <div class="card login-card">
          <h3>管理员登录</h3>
          <label>账号</label>
          <input v-model="loginForm.username" />
          <label>密码</label>
          <input v-model="loginForm.password" type="password" />
          <div class="form-actions">
            <button class="btn-primary" @click="login">登录</button>
          </div>
          <pre v-if="loginResult" class="raw">{{ loginResult }}</pre>
        </div>
      </div>

      <div class="tabs-row" v-if="isAdmin">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          :class="['tab-btn', { active: selectedTab === tab.key }]"
          @click="selectedTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="admin-grid" v-if="isAdmin">
        <template v-if="selectedTab === 'companies'">
        <div class="card section-card">
          <div class="section-head">
            <h3>企业列表</h3>
            <div class="actions">
              <button class="btn-outline" @click="loadCompanies">加载</button>
              <button class="btn-ghost" @click="showRaw = !showRaw">{{ showRaw ? '隐藏原始数据' : '查看原始数据' }}</button>
              <button class="btn-primary" @click="startCreateCompany">新增企业</button>
            </div>
          </div>
          <pre v-if="showRaw" class="raw">{{ companiesResult }}</pre>
          <div class="list" v-if="companiesTable.length">
            <div class="item" v-for="c in companiesTable" :key="c.id" :class="{ selected: editingCompanyId === c.id }">
              <div class="item-head">
                <strong>{{ c.name }}</strong>
                <span class="status-pill" :class="c.active ? 'active' : 'inactive'">{{ c.active ? '正常' : '冻结' }}</span>
              </div>
              <p>行业：{{ c.industry || '未填写' }}</p>
              <p>地址：{{ c.address || '未填写' }}</p>
              <p>官网：<a v-if="c.website" :href="c.website" target="_blank">{{ c.website }}</a><span v-else>未填写</span></p>
              <p class="muted">简介：{{ c.description || '暂无简介' }}</p>
              <div class="actions">
                <button class="btn-outline" @click="pickCompany(c)">编辑</button>
                <button class="btn-danger" @click="deleteCompany(c.id)">删除</button>
                <button class="btn-outline" :disabled="busy || c.active === false" @click="setCompanyStatus(c.id, false)">
                  冻结
                </button>
                <button
                  class="btn-primary"
                    :disabled="busy || c.active === true"
                    @click="setCompanyStatus(c.id, true)"
                  >
                    解冻
                </button>
              </div>
            </div>
          </div>
          <div class="notice" v-else>暂无企业数据</div>

          <div class="card detail-card" v-if="selectedCompany">
            <h4>企业详情</h4>
            <p>名称：{{ selectedCompany.name }}</p>
            <p>行业：{{ selectedCompany.industry || '未填写' }}</p>
            <p>地址：{{ selectedCompany.address || '未填写' }}</p>
            <p>官网：{{ selectedCompany.website || '未填写' }}</p>
            <p>状态：<span class="status-pill" :class="selectedCompany.active ? 'active' : 'inactive'">{{ selectedCompany.active ? '正常' : '冻结' }}</span></p>
            <p class="muted">简介：{{ selectedCompany.description || '暂无简介' }}</p>
          </div>

          <form class="card form-card" v-if="showCompanyForm || companyForm.id" @keydown.enter.prevent="confirmSaveCompany" @submit.prevent="confirmSaveCompany">
            <h4>{{ companyForm.id ? '编辑企业' : '新增企业' }}</h4>
            <label>名称</label>
            <input v-model="companyForm.name" />
            <label>行业</label>
            <input v-model="companyForm.industry" />
            <label>地址</label>
            <input v-model="companyForm.address" placeholder="如：南京路100" />
            <label>官网</label>
            <input v-model="companyForm.website" placeholder="https://example.com" />
            <label>描述</label>
            <textarea v-model="companyForm.description" rows="3"></textarea>
            <label class="checkbox-row">
              <input type="checkbox" v-model="companyForm.active" />
              <span>状态：{{ companyForm.active ? '正常' : '冻结' }}</span>
            </label>
            <div class="actions">
              <button class="btn-primary" type="submit">{{ companyForm.id ? '保存修改' : '创建企业' }}</button>
              <button class="btn-outline" type="button" @click="resetCompanyForm">重置</button>
            </div>
          </form>
        </div>
        </template>

        <template v-if="selectedTab === 'jobSeekers'">
          <div class="card section-card">
            <div class="section-head">
              <h3>个人列表</h3>
              <div class="actions">
                <button class="btn-outline" @click="loadJobSeekers">加载</button>
                <button class="btn-ghost" @click="showJobRaw = !showJobRaw">{{ showJobRaw ? '隐藏原始数据' : '查看原始数据' }}</button>
                <button class="btn-primary" @click="showJobForm = true">新增个人</button>
              </div>
            </div>
            <pre v-if="showJobRaw" class="raw">{{ jobSeekersResult }}</pre>
            <div class="list" v-if="jobSeekersTable.length">
              <div
                class="item"
                v-for="p in jobSeekersTable"
                :key="p.id"
                :class="{ selected: selectedJobSeeker?.id === p.id }"
                @click="pickJobSeeker(p)"
              >
                <div class="item-head">
                  <strong>{{ p.username }}</strong>
                  <span class="status-pill" :class="p.active ? 'active' : 'inactive'">{{ p.active ? '正常' : '冻结' }}</span>
                </div>
                <p>{{ p.name || '未填写' }}</p>
                <p class="muted">电话：{{ p.phone || '未填' }} ｜ 邮箱：{{ p.email || '未填' }}</p>
                <div class="actions">
                  <button class="btn-danger" @click.stop="deleteJobSeeker(p.id)">删除</button>
                  <button class="btn-outline" :disabled="busy || p.active === false" @click.stop="setJobSeekerStatus(p.id, false)">
                    冻结
                  </button>
                  <button
                    class="btn-primary"
                    :disabled="busy || p.active === true"
                    @click.stop="setJobSeekerStatus(p.id, true)"
                  >
                    解冻
                  </button>
                </div>
              </div>
            </div>
            <div class="notice" v-else>暂无个人数据</div>
          </div>

          <div class="card detail-card" v-if="selectedJobSeeker">
            <h4>个人详情</h4>
            <p>用户名：{{ selectedJobSeeker.username }}</p>
            <p>姓名：{{ selectedJobSeeker.name || '未填写' }}</p>
            <p>电话：{{ selectedJobSeeker.phone || '未填写' }}</p>
            <p>邮箱：{{ selectedJobSeeker.email || '未填写' }}</p>
            <p>学历：{{ selectedJobSeeker.education || '未填写' }}</p>
            <p>经验：{{ selectedJobSeeker.experience || '未填写' }}</p>
            <p>技能：{{ selectedJobSeeker.skills || '未填写' }}</p>
            <p>证书：{{ selectedJobSeeker.certificates || '未填写' }}</p>
            <p>状态：<span class="status-pill" :class="selectedJobSeeker.active ? 'active' : 'inactive'">{{ selectedJobSeeker.active ? '正常' : '冻结' }}</span></p>
          </div>

          <form class="card form-card" v-if="showJobForm" @keydown.enter.prevent="confirmSaveJobSeeker" @submit.prevent="confirmSaveJobSeeker">
            <h4>新增个人</h4>
            <label>用户名</label>
            <input v-model="jobSeekerForm.username" />
            <label>密码</label>
            <input type="password" v-model="jobSeekerForm.password" />
            <label>姓名</label>
            <input v-model="jobSeekerForm.name" />
            <label>电话</label>
            <input v-model="jobSeekerForm.phone" />
            <label>邮箱</label>
            <input v-model="jobSeekerForm.email" />
            <div class="actions">
              <button class="btn-primary" type="submit">创建个人</button>
              <button class="btn-outline" type="button" @click="resetJobSeekerForm">重置</button>
            </div>
            <p class="hint">创建成功后，如需冻结可在列表点击冻结按钮。</p>
          </form>
        </template>

        <template v-if="selectedTab === 'guide'">
          <div class="card section-card">
            <div class="section-head">
              <h3>就业指南管理</h3>
              <div class="actions">
                <button class="btn-outline" @click="loadGuides">加载</button>
                <button class="btn-ghost" @click="showGuideRaw = !showGuideRaw">{{ showGuideRaw ? '隐藏原始数据' : '查看原始数据' }}</button>
                <button class="btn-primary" @click="startCreateGuide">新增指南</button>
              </div>
            </div>
            <pre v-if="showGuideRaw" class="raw">{{ guideResult }}</pre>
            <div class="list" v-if="guidesTable.length">
              <div class="item" v-for="g in guidesTable" :key="g.id" :class="{ selected: editingGuideId === g.id }">
                <div class="item-head">
                  <strong>{{ g.title }}</strong>
                  <span class="status-pill">{{ g.category || '未分类' }}</span>
                </div>
                <p class="muted">创建时间：{{ g.createdAt || '未知' }}</p>
                <div class="actions">
                  <button class="btn-outline" @click="pickGuide(g)">编辑</button>
                  <button class="btn-danger" @click="deleteGuide(g.id)">删除</button>
                </div>
              </div>
            </div>
            <div class="notice" v-else>暂无就业指南</div>
          </div>

          <div v-if="showGuideForm" class="modal-overlay" @click.self="resetGuideForm">
            <form class="modal-content" @submit.prevent="confirmSaveGuide">
              <div class="modal-header">
                <h4>{{ editingGuideId ? '编辑指南' : '新增指南' }}</h4>
                <button type="button" class="btn-close" @click="resetGuideForm">×</button>
              </div>
              <div class="modal-body">
                <label>标题</label>
                <input v-model="guideForm.title" />
                <label>分类</label>
                <input v-model="guideForm.category" />
                <label>内容</label>
                <textarea v-model="guideForm.content" rows="4"></textarea>
              </div>
              <div class="modal-footer actions">
                <button class="btn-primary" type="submit">{{ editingGuideId ? '保存修改' : '发布' }}</button>
                <button class="btn-outline" type="button" @click="resetGuideForm">取消</button>
              </div>
              <pre v-if="guideResult" class="raw">{{ guideResult }}</pre>
            </form>
          </div>
        </template>

        <template v-if="selectedTab === 'jobFair'">
          <div class="card section-card">
            <div class="section-head">
              <h3>招聘会管理</h3>
              <div class="actions">
                <button class="btn-outline" @click="loadJobFairs">加载</button>
                <button class="btn-ghost" @click="showJobFairRaw = !showJobFairRaw">{{ showJobFairRaw ? '隐藏原始数据' : '查看原始数据' }}</button>
                <button class="btn-primary" @click="startCreateJobFair">发布招聘会</button>
              </div>
            </div>
            <pre v-if="showJobFairRaw" class="raw">{{ jobFairResult }}</pre>
            <div class="list" v-if="jobFairsTable.length">
              <div class="item" v-for="f in jobFairsTable" :key="f.id" :class="{ selected: editingJobFairId === f.id }">
                <div class="item-head">
                  <strong>{{ f.title }}</strong>
                  <span class="status-pill">{{ f.eventDate || '未填写日期' }}</span>
                </div>
                <p>地点：{{ f.location || '未填写' }}</p>
                <p>主办方：{{ f.organizer || '未填写' }}</p>
                <p class="muted">描述：{{ f.description || '暂无描述' }}</p>
                <div class="actions">
                  <button class="btn-outline" @click.stop="pickJobFair(f)">编辑</button>
                  <button class="btn-danger" @click.stop="deleteJobFair(f.id)">删除</button>
                </div>
              </div>
            </div>
            <div class="notice" v-else>暂无招聘会</div>
          </div>

          <div v-if="showJobFairForm" class="modal-overlay" @click.self="resetJobFairForm">
            <form class="modal-content" @submit.prevent="confirmSaveJobFair">
              <div class="modal-header">
                <h4>{{ editingJobFairId ? '编辑招聘会' : '发布招聘会' }}</h4>
                <button type="button" class="btn-close" @click="resetJobFairForm">×</button>
              </div>
              <div class="modal-body">
                <label>标题</label>
                <input v-model="jobFairForm.title" />
                <label>日期（yyyy-MM-dd）</label>
                <input v-model="jobFairForm.eventDate" placeholder="2025-02-01" />
                <label>地点</label>
                <input v-model="jobFairForm.location" />
                <label>主办方</label>
                <input v-model="jobFairForm.organizer" />
                <label>描述</label>
                <textarea v-model="jobFairForm.description" rows="3"></textarea>
              </div>
              <div class="modal-footer actions">
                <button class="btn-primary" type="submit">{{ editingJobFairId ? '保存修改' : '发布' }}</button>
                <button class="btn-outline" type="button" @click="resetJobFairForm">取消</button>
              </div>
              <pre v-if="jobFairResult" class="raw">{{ jobFairResult }}</pre>
            </form>
          </div>
        </template>

        <template v-if="selectedTab === 'partTime'">
          <div class="card section-card">
            <div class="section-head">
              <h3>兼职天地管理</h3>
              <div class="actions">
                <button class="btn-outline" @click="loadPartTime">加载</button>
                <button class="btn-ghost" @click="showPartTimeRaw = !showPartTimeRaw">{{ showPartTimeRaw ? '隐藏原始数据' : '查看原始数据' }}</button>
                <button class="btn-primary" @click="startCreatePartTime">新增兼职</button>
              </div>
            </div>
            <pre v-if="showPartTimeRaw" class="raw">{{ partTimeResult }}</pre>
            <div class="list" v-if="partTimeTable.length">
              <div class="item" v-for="p in partTimeTable" :key="p.id" :class="{ selected: editingPartTimeId === p.id }">
                <div class="item-head">
                  <strong>{{ p.title }}</strong>
                  <span class="status-pill">{{ p.location || '未填写地点' }}</span>
                </div>
                <p>薪酬：{{ p.pay || '未填写' }}</p>
                <p>班次：{{ p.schedule || '未填写' }}</p>
                <p>电话：{{ p.contactPhone || '未填写' }}</p>
                <p class="muted">描述：{{ p.description || '暂无描述' }}</p>
                <div class="actions">
                  <button class="btn-outline" @click.stop="pickPartTime(p)">编辑</button>
                  <button class="btn-danger" @click.stop="deletePartTimePost(p.id)">删除</button>
                </div>
              </div>
            </div>
            <div class="notice" v-else>暂无兼职信息</div>
          </div>

          <div v-if="showPartTimeForm" class="modal-overlay" @click.self="resetPartTimeForm">
            <form class="modal-content" @submit.prevent="confirmSavePartTime">
              <div class="modal-header">
                <h4>{{ editingPartTimeId ? '编辑兼职' : '新增兼职' }}</h4>
                <button type="button" class="btn-close" @click="resetPartTimeForm">×</button>
              </div>
              <div class="modal-body">
                <label>标题</label>
                <input v-model="partTimeForm.title" />
                <label>地点</label>
                <input v-model="partTimeForm.location" />
                <label>薪酬</label>
                <input v-model="partTimeForm.pay" placeholder="120元/天 或 30元/时" />
                <label>班次安排</label>
                <input v-model="partTimeForm.schedule" placeholder="周末/晚上/弹性" />
                <label>联系电话</label>
                <input v-model="partTimeForm.contactPhone" placeholder="如：13800000000" />
                <label>描述</label>
                <textarea v-model="partTimeForm.description" rows="3"></textarea>
              </div>
              <div class="modal-footer actions">
                <button class="btn-primary" type="submit">{{ editingPartTimeId ? '保存修改' : '发布' }}</button>
                <button class="btn-outline" type="button" @click="resetPartTimeForm">取消</button>
              </div>
              <pre v-if="partTimeResult" class="raw">{{ partTimeResult }}</pre>
            </form>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, onMounted, watch } from 'vue';
import { api, formatJson } from '../components/api';

const tabs = [
  { key: 'companies', label: '企业管理' },
  { key: 'jobSeekers', label: '个人管理' },
  { key: 'guide', label: '就业指南' },
  { key: 'jobFair', label: '招聘会' },
  { key: 'partTime', label: '兼职天地' }
];
const selectedTab = ref('companies');

const loginForm = ref({ username: 'admin', password: 'admin123' });
const loginResult = ref('');
const companiesResult = ref('');
const jobSeekersResult = ref('');
const guideForm = ref({ title: '', category: '', content: '' });
const guideResult = ref('');
const jobFairForm = ref({
  title: '',
  eventDate: '',
  location: '',
  organizer: '',
  description: ''
});
const jobFairResult = ref('');
const showJobFairRaw = ref(false);
const showJobFairForm = ref(false);
const jobFairsTable = ref([]);
const editingJobFairId = ref(null);
const partTimeForm = ref({
  title: '',
  location: '',
  description: '',
  pay: '',
  schedule: '',
  contactPhone: ''
});
const partTimeResult = ref('');
const showPartTimeRaw = ref(false);
const showPartTimeForm = ref(false);
const partTimeTable = ref([]);
const editingPartTimeId = ref(null);
const warning = ref('');
const jobSeekersTable = ref([]);
const companiesTable = ref([]);
const showRaw = ref(false);
const showJobRaw = ref(false);
const showGuideRaw = ref(false);
const busy = ref(false);
const showJobForm = ref(false);
const showGuideForm = ref(false);
const guidesTable = ref([]);
const editingGuideId = ref(null);
const companyForm = ref({
  id: null,
  name: '',
  industry: '',
  description: '',
  website: '',
  address: '',
  active: true
});
const selectedCompany = ref(null);
const showCompanyForm = ref(false);
const editingCompanyId = ref(null);
const selectedJobSeeker = ref(null);
const jobSeekerForm = ref({
  username: '',
  password: '',
  name: '',
  phone: '',
  email: ''
});

const authRaw = localStorage.getItem('auth');
const auth = authRaw ? JSON.parse(authRaw) : null;
const isAdmin = computed(() => auth?.role === 'admin');

watch(
  isAdmin,
  (val) => {
    warning.value = val ? '' : '请先登录（管理员角色）再操作。';
    if (val) {
      loadCompanies();
      loadJobSeekers();
    }
  },
  { immediate: true }
);

onMounted(() => {
  if (isAdmin.value) {
    loadCompanies();
    loadJobSeekers();
  }
});

async function login() {
  if (!loginForm.value.username || !loginForm.value.password) {
    loginResult.value = formatJson({ error: '请输入账号和密码' });
    return;
  }
  try {
    const data = await api('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify(loginForm.value)
    });
    loginResult.value = formatJson(data);
    // 确保token是字符串
    const token = typeof data === 'string' ? data : (data?.token || data);
    localStorage.setItem('auth', JSON.stringify({ 
      role: 'admin', 
      username: loginForm.value.username,
      token: token
    }));
  } catch (error) {
    loginResult.value = formatJson({ error: error.message });
  }
}

async function loadCompanies() {
  try {
    busy.value = true;
    const data = await api('/api/admin/companies');
    companiesResult.value = formatJson(data);
    if (Array.isArray(data)) {
      companiesTable.value = data;
    } else if (data && Array.isArray(data.content)) {
      companiesTable.value = data.content;
    } else {
      companiesTable.value = [];
    }
  } catch (error) {
    companiesResult.value = formatJson({ error: error.message });
    companiesTable.value = [];
  } finally {
    busy.value = false;
  }
}

async function loadJobSeekers() {
  try {
    busy.value = true;
    const data = await api('/api/admin/job-seekers');
    jobSeekersResult.value = formatJson(data);
    if (Array.isArray(data)) {
      jobSeekersTable.value = data;
    } else if (data && Array.isArray(data.content)) {
      jobSeekersTable.value = data.content;
    } else {
      jobSeekersTable.value = [];
    }
  } catch (error) {
    jobSeekersResult.value = formatJson({ error: error.message });
    jobSeekersTable.value = [];
  } finally {
    busy.value = false;
  }
}

function pickJobSeeker(p) {
  selectedJobSeeker.value = p;
}

async function deleteJobSeeker(id) {
  if (!confirm('确认删除该个人用户吗？')) return;
  try {
    busy.value = true;
    await api(`/api/admin/job-seekers/${id}`, { method: 'DELETE' });
    await loadJobSeekers();
    if (selectedJobSeeker.value?.id === id) {
      selectedJobSeeker.value = null;
    }
  } catch (error) {
    jobSeekersResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

function resetJobSeekerForm() {
  jobSeekerForm.value = {
    username: '',
    password: '',
    name: '',
    phone: '',
    email: ''
  };
  showJobForm.value = false;
}

async function saveJobSeeker() {
  if (!jobSeekerForm.value.username || !jobSeekerForm.value.password) {
    jobSeekersResult.value = formatJson({ error: '请填写用户名与密码' });
    return;
  }
  try {
    busy.value = true;
    const payload = { ...jobSeekerForm.value };
    const created = await api('/api/job-seekers/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    jobSeekersResult.value = formatJson(created);
    await loadJobSeekers();
    resetJobSeekerForm();
  } catch (error) {
    jobSeekersResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

function confirmSaveJobSeeker() {
  if (confirm('确认创建新的个人用户吗？')) {
    saveJobSeeker();
  }
}

async function createGuide() {
  try {
    const data = await api('/api/admin/content/career-guides', {
      method: 'POST',
      body: JSON.stringify(guideForm.value)
    });
    guideResult.value = formatJson(data);
  } catch (error) {
    guideResult.value = formatJson({ error: error.message });
  }
}

function startCreateGuide() {
  resetGuideForm();
  showGuideForm.value = true;
}

function pickGuide(guide) {
  guideForm.value = {
    title: guide.title || '',
    category: guide.category || '',
    content: guide.content || ''
  };
  editingGuideId.value = guide.id;
  showGuideForm.value = true;
}

function resetGuideForm() {
  guideForm.value = { title: '', category: '', content: '' };
  editingGuideId.value = null;
  showGuideForm.value = false;
}

async function loadGuides() {
  try {
    busy.value = true;
    const data = await api('/api/admin/content/career-guides');
    guideResult.value = formatJson(data);
    guidesTable.value = Array.isArray(data) ? data : [];
  } catch (error) {
    guideResult.value = formatJson({ error: error.message });
    guidesTable.value = [];
  } finally {
    busy.value = false;
  }
}

async function saveGuide() {
  if (!guideForm.value.title || !guideForm.value.content) {
    guideResult.value = formatJson({ error: '请填写标题与内容' });
    return;
  }
  try {
    busy.value = true;
    if (editingGuideId.value) {
      const data = await api(`/api/admin/content/career-guides/${editingGuideId.value}`, {
        method: 'PUT',
        body: JSON.stringify(guideForm.value)
      });
      guideResult.value = formatJson(data);
    } else {
      await createGuide();
    }
    await loadGuides();
    resetGuideForm();
  } catch (error) {
    guideResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

function confirmSaveGuide() {
  const action = editingGuideId.value ? '确认保存修改吗？' : '确认发布新的就业指南吗？';
  if (confirm(action)) {
    saveGuide();
  }
}

async function deleteGuide(id) {
  if (!confirm('确认删除该就业指南吗？')) return;
  try {
    busy.value = true;
    await api(`/api/admin/content/career-guides/${id}`, { method: 'DELETE' });
    await loadGuides();
    if (editingGuideId.value === id) {
      resetGuideForm();
    }
  } catch (error) {
    guideResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

function startCreateCompany() {
  selectedTab.value = 'companies';
  resetCompanyForm();
  showCompanyForm.value = true;
}

function pickCompany(c) {
  companyForm.value = {
    id: c.id,
    name: c.name || '',
    industry: c.industry || '',
    description: c.description || '',
    website: c.website || '',
    address: c.address || '',
    active: !!c.active
  };
  selectedTab.value = 'companies';
  selectedCompany.value = c;
  showCompanyForm.value = true;
  editingCompanyId.value = c.id;
}

function resetCompanyForm() {
  companyForm.value = {
    id: null,
    name: '',
    industry: '',
    description: '',
    website: '',
    address: '',
    active: true
  };
  selectedCompany.value = null;
  showCompanyForm.value = false;
  editingCompanyId.value = null;
}

async function saveCompany() {
  try {
    busy.value = true;
    if (!companyForm.value.name) {
      companiesResult.value = formatJson({ error: '请填写企业名称' });
      return;
    }
    const payload = { ...companyForm.value };
    if (companyForm.value.id) {
      await api(`/api/admin/companies/${companyForm.value.id}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
    } else {
      await api('/api/admin/companies', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    }
    await loadCompanies();
    resetCompanyForm();
  } catch (error) {
    companiesResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

async function deleteCompany(id) {
  try {
    busy.value = true;
    await api(`/api/admin/companies/${id}`, { method: 'DELETE' });
    await loadCompanies();
    if (selectedCompany.value?.id === id) {
      resetCompanyForm();
    }
  } catch (error) {
    companiesResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

function confirmSaveCompany() {
  if (confirm('确认保存当前企业信息吗？')) {
    saveCompany();
  }
}

async function createJobFair() {
  try {
    const data = await api('/api/admin/content/job-fairs', {
      method: 'POST',
      body: JSON.stringify(jobFairForm.value)
    });
    jobFairResult.value = formatJson(data);
  } catch (error) {
    jobFairResult.value = formatJson({ error: error.message });
  }
}

function startCreateJobFair() {
  resetJobFairForm();
  showJobFairForm.value = true;
}

function pickJobFair(fair) {
  jobFairForm.value = {
    title: fair.title || '',
    eventDate: fair.eventDate || '',
    location: fair.location || '',
    organizer: fair.organizer || '',
    description: fair.description || ''
  };
  editingJobFairId.value = fair.id;
  showJobFairForm.value = true;
}

function resetJobFairForm() {
  jobFairForm.value = {
    title: '',
    eventDate: '',
    location: '',
    organizer: '',
    description: ''
  };
  editingJobFairId.value = null;
  showJobFairForm.value = false;
}

async function loadJobFairs() {
  try {
    busy.value = true;
    const data = await api('/api/admin/content/job-fairs');
    jobFairResult.value = formatJson(data);
    jobFairsTable.value = Array.isArray(data) ? data : [];
  } catch (error) {
    jobFairResult.value = formatJson({ error: error.message });
    jobFairsTable.value = [];
  } finally {
    busy.value = false;
  }
}

async function saveJobFair() {
  if (!jobFairForm.value.title || !jobFairForm.value.eventDate) {
    jobFairResult.value = formatJson({ error: '请填写标题与日期' });
    return;
  }
  try {
    busy.value = true;
    if (editingJobFairId.value) {
      const data = await api(`/api/admin/content/job-fairs/${editingJobFairId.value}`, {
        method: 'PUT',
        body: JSON.stringify(jobFairForm.value)
      });
      jobFairResult.value = formatJson(data);
    } else {
      await createJobFair();
    }
    await loadJobFairs();
    resetJobFairForm();
  } catch (error) {
    jobFairResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

function confirmSaveJobFair() {
  const action = editingJobFairId.value ? '确认保存修改吗？' : '确认发布新的招聘会吗？';
  if (confirm(action)) {
    saveJobFair();
  }
}

async function deleteJobFair(id) {
  if (!confirm('确认删除该招聘会吗？')) return;
  try {
    busy.value = true;
    await api(`/api/admin/content/job-fairs/${id}`, { method: 'DELETE' });
    await loadJobFairs();
    if (editingJobFairId.value === id) {
      resetJobFairForm();
    }
  } catch (error) {
    jobFairResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

async function createPartTime() {
  try {
    const data = await api('/api/admin/content/part-time', {
      method: 'POST',
      body: JSON.stringify(partTimeForm.value)
    });
    partTimeResult.value = formatJson(data);
  } catch (error) {
    partTimeResult.value = formatJson({ error: error.message });
  }
}

function startCreatePartTime() {
  resetPartTimeForm();
  showPartTimeForm.value = true;
}

function pickPartTime(part) {
  partTimeForm.value = {
    title: part.title || '',
    location: part.location || '',
    description: part.description || '',
    pay: part.pay || '',
    schedule: part.schedule || '',
    contactPhone: part.contactPhone || ''
  };
  editingPartTimeId.value = part.id;
  showPartTimeForm.value = true;
}

function resetPartTimeForm() {
  partTimeForm.value = {
    title: '',
    location: '',
    description: '',
    pay: '',
    schedule: '',
    contactPhone: ''
  };
  editingPartTimeId.value = null;
  showPartTimeForm.value = false;
}

async function loadPartTime() {
  try {
    busy.value = true;
    const data = await api('/api/admin/content/part-time');
    partTimeResult.value = formatJson(data);
    partTimeTable.value = Array.isArray(data) ? data : [];
  } catch (error) {
    partTimeResult.value = formatJson({ error: error.message });
    partTimeTable.value = [];
  } finally {
    busy.value = false;
  }
}

async function savePartTime() {
  if (!partTimeForm.value.title || !partTimeForm.value.location) {
    partTimeResult.value = formatJson({ error: '请填写标题与地点' });
    return;
  }
  try {
    busy.value = true;
    if (editingPartTimeId.value) {
      const data = await api(`/api/admin/content/part-time/${editingPartTimeId.value}`, {
        method: 'PUT',
        body: JSON.stringify(partTimeForm.value)
      });
      partTimeResult.value = formatJson(data);
    } else {
      await createPartTime();
    }
    await loadPartTime();
    resetPartTimeForm();
  } catch (error) {
    partTimeResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

function confirmSavePartTime() {
  const action = editingPartTimeId.value ? '确认保存修改吗？' : '确认发布新的兼职信息吗？';
  if (confirm(action)) {
    savePartTime();
  }
}

async function deletePartTimePost(id) {
  if (!confirm('确认删除该兼职信息吗？')) return;
  try {
    busy.value = true;
    await api(`/api/admin/content/part-time/${id}`, { method: 'DELETE' });
    await loadPartTime();
    if (editingPartTimeId.value === id) {
      resetPartTimeForm();
    }
  } catch (error) {
    partTimeResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

async function setCompanyStatus(id, active) {
  try {
    busy.value = true;
    await api(`/api/admin/companies/${id}/status?active=${active}`, { method: 'PUT' });
    await loadCompanies();
  } catch (error) {
    companiesResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}

async function setJobSeekerStatus(id, active) {
  try {
    busy.value = true;
    await api(`/api/admin/job-seekers/${id}/status?active=${active}`, { method: 'PUT' });
    await loadJobSeekers();
  } catch (error) {
    jobSeekersResult.value = formatJson({ error: error.message });
  } finally {
    busy.value = false;
  }
}
</script>

<style scoped>
/* ===== HarmonyOS 5 Dark Space Theme - Admin Page ===== */
.admin-page {
  min-height: 100vh;
  padding: 24px 0 60px;
  position: relative;
}

.admin-hero {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 24px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0,125,255,0.1);
  border: 1px solid rgba(100, 180, 255, 0.15);
  transition: all 0.3s ease;
}

.admin-hero:hover {
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.4), 0 0 60px rgba(0,125,255,0.15);
  border-color: rgba(100, 180, 255, 0.25);
}

.admin-hero h2 {
  margin: 6px 0 4px;
  font-size: 22px;
  color: #FFFFFF;
}

.eyebrow {
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  background: var(--h-primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  font-weight: 600;
}

.hero-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.alert {
  margin: 16px 0 0;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 14px;
}

.alert.warning {
  background: rgba(255, 195, 0, 0.15);
  color: #FFD54F;
  border: 1px solid rgba(255, 195, 0, 0.3);
}

.alert.loading {
  background: rgba(0, 125, 255, 0.15);
  color: #64B5F6;
  border: 1px solid rgba(0, 125, 255, 0.3);
}

.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin: 20px 0 8px;
}

.metric-card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 12px;
  padding: 18px 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.08);
  border: 1px solid rgba(100, 180, 255, 0.12);
  transition: all 0.3s ease;
}

.metric-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), 0 0 50px rgba(0,125,255,0.15);
  border-color: rgba(100, 180, 255, 0.25);
}

.metric-value {
  font-size: 28px;
  font-weight: 700;
  color: #FFFFFF;
}

.metric-label {
  color: rgba(180, 210, 255, 0.6);
  font-size: 13px;
}

.login-grid {
  margin-top: 20px;
  max-width: 480px;
}

.login-card h3 {
  margin-top: 0;
  color: #FFFFFF;
}

.form-actions {
  margin-top: 16px;
  display: flex;
  gap: 12px;
}

.tabs-row {
  margin-top: 20px;
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 12px;
  padding: 8px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  border: 1px solid rgba(100, 180, 255, 0.12);
}

.tab-btn {
  border: 1px solid transparent;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(180, 210, 255, 0.6);
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 14px;
  transition: all 0.3s ease;
}

.tab-btn:hover {
  color: #00C4CC;
  border-color: rgba(0, 196, 204, 0.3);
  background: rgba(0, 196, 204, 0.08);
}

.tab-btn.active {
  background: rgba(0, 196, 204, 0.15);
  color: #00C4CC;
  border-color: rgba(0, 196, 204, 0.4);
}

.admin-grid {
  margin-top: 16px;
  display: grid;
  gap: 20px;
}

.card {
  background: rgba(15, 20, 35, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 12px;
  padding: 20px 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.08);
  border: 1px solid rgba(100, 180, 255, 0.12);
}

.section-card {
  padding: 20px 24px;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.section-head h3 {
  margin: 0;
  font-size: 18px;
  color: #FFFFFF;
}

.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-primary {
  background: var(--h-primary-gradient);
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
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

.btn-outline {
  border: 1px solid rgba(0, 196, 204, 0.4);
  color: #00C4CC;
  background: transparent;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.btn-outline:hover {
  background: rgba(0, 196, 204, 0.1);
  border-color: rgba(0, 196, 204, 0.6);
}

.btn-ghost {
  background: rgba(255, 255, 255, 0.05);
  color: rgba(180, 210, 255, 0.7);
  border: 1px solid rgba(100, 180, 255, 0.1);
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF;
}

.btn-danger {
  background: rgba(250, 81, 81, 0.15);
  color: #FF8A80;
  border: 1px solid rgba(250, 81, 81, 0.3);
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.btn-danger:hover {
  background: rgba(250, 81, 81, 0.25);
  border-color: rgba(250, 81, 81, 0.5);
}

.list {
  display: grid;
  gap: 12px;
}

.item {
  padding: 16px;
  border-radius: 10px;
  border: 1px solid rgba(100, 180, 255, 0.1);
  background: rgba(255, 255, 255, 0.03);
  transition: all 0.3s ease;
}

.item:hover {
  border-color: rgba(0, 196, 204, 0.4);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,125,255,0.1);
  background: rgba(255, 255, 255, 0.05);
}

.item.selected {
  border-color: #00C4CC;
  background: rgba(0, 196, 204, 0.08);
}

.item-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.item-head strong {
  color: #FFFFFF;
}

.item p {
  color: rgba(180, 210, 255, 0.7);
  margin: 6px 0;
  font-size: 14px;
}

.status-pill {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}

.status-pill.active {
  background: rgba(0, 181, 120, 0.15);
  color: #69F0AE;
  border: 1px solid rgba(0, 181, 120, 0.3);
}

.status-pill.inactive {
  background: rgba(250, 81, 81, 0.15);
  color: #FF8A80;
  border: 1px solid rgba(250, 81, 81, 0.3);
}

.detail-card,
.form-card {
  margin-top: 16px;
}

.form-card label {
  display: block;
  margin: 12px 0 6px;
  color: rgba(220, 230, 255, 0.9);
  font-size: 14px;
  font-weight: 500;
}

.form-card input,
.form-card textarea,
.form-card select {
  width: 100%;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(100, 180, 255, 0.15);
  border-radius: 8px;
  color: #FFFFFF;
  font-size: 14px;
  transition: all 0.3s ease;
}

.form-card input::placeholder,
.form-card textarea::placeholder {
  color: rgba(180, 210, 255, 0.4);
}

.form-card input:focus,
.form-card textarea:focus,
.form-card select:focus {
  outline: none;
  border-color: rgba(0, 196, 204, 0.5);
  box-shadow: 0 0 20px rgba(0, 196, 204, 0.2);
  background: rgba(255, 255, 255, 0.08);
}

.form-card select option {
  background: #1a1f35;
  color: #FFFFFF;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  backdrop-filter: blur(8px);
}

.modal-content {
  width: min(680px, 92vw);
  max-height: 90vh;
  overflow: auto;
  background: rgba(20, 25, 45, 0.98);
  border-radius: 16px;
  padding: 0;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 80px rgba(0, 125, 255, 0.15);
  border: 1px solid rgba(100, 180, 255, 0.2);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(100, 180, 255, 0.1);
  background: rgba(255, 255, 255, 0.02);
}

.modal-header h4 {
  margin: 0;
  color: #FFFFFF;
}

.modal-body {
  padding: 16px 20px;
  display: grid;
  gap: 10px;
}

.modal-body label {
  display: block;
  margin: 8px 0 4px;
  color: rgba(220, 230, 255, 0.9);
  font-size: 14px;
}

.modal-body input,
.modal-body textarea {
  width: 100%;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(100, 180, 255, 0.15);
  border-radius: 8px;
  color: #FFFFFF;
  font-size: 14px;
  transition: all 0.3s ease;
}

.modal-body input::placeholder,
.modal-body textarea::placeholder {
  color: rgba(180, 210, 255, 0.4);
}

.modal-body input:focus,
.modal-body textarea:focus {
  outline: none;
  border-color: rgba(0, 196, 204, 0.5);
  box-shadow: 0 0 20px rgba(0, 196, 204, 0.2);
}

.modal-footer {
  padding: 12px 20px 20px;
  border-top: 1px solid rgba(100, 180, 255, 0.1);
  background: rgba(255, 255, 255, 0.02);
}

.btn-close {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  cursor: pointer;
  font-size: 20px;
  line-height: 1;
  color: rgba(180, 210, 255, 0.7);
  transition: all 0.3s ease;
}

.btn-close:hover {
  background: rgba(255, 82, 82, 0.2);
  color: #FF8A80;
}

.checkbox-row {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(180, 210, 255, 0.8);
}

.checkbox-row input[type="checkbox"] {
  width: auto;
}

.raw {
  margin-top: 12px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(100, 180, 255, 0.1);
  border-radius: 8px;
  padding: 12px;
  max-height: 260px;
  overflow: auto;
  font-size: 12px;
  color: rgba(180, 210, 255, 0.7);
}

.notice {
  padding: 16px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  color: rgba(180, 210, 255, 0.5);
  text-align: center;
  border: 1px solid rgba(100, 180, 255, 0.08);
}

.muted {
  color: rgba(180, 210, 255, 0.5);
  margin: 0;
}

.hint {
  margin-top: 12px;
  font-size: 13px;
  color: rgba(180, 210, 255, 0.4);
}

@media (max-width: 860px) {
  .admin-hero {
    flex-direction: column;
    align-items: flex-start;
  }

  .section-head {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
