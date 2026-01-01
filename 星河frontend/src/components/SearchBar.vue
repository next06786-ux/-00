<template>
  <div class="h-search-box">
    <div class="shell h-search-wrapper">
      <div class="h-search-bar">
        <div class="h-search-input-group">
          <span class="h-search-icon"></span>
          <input 
            type="text" 
            placeholder="搜索职位、公司或关键词" 
            v-model="keyword" 
            @keyup.enter="handleSearch" 
          />
        </div>
        <div class="h-search-city">
          <span class="h-search-city__icon"></span>
          <span class="h-search-city__name">天津</span>
          <span class="h-search-city__change">[切换]</span>
        </div>
        <button class="h-search-btn" @click="handleSearch">搜索</button>
      </div>
      <div class="h-hot-search">
        <span class="h-hot-search__label">热门：</span>
        <a 
          v-for="item in hotItems" 
          :key="item" 
          class="h-hot-search__item"
          @click.prevent="quickSearch(item)"
        >
          {{ item }}
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const keyword = ref('');
const hotItems = ['Java', '前端', '产品经理', 'UI设计', '销售', '人力资源'];

function handleSearch() {
  if (keyword.value.trim()) {
    router.push({ path: '/jobs', query: { keyword: keyword.value } });
  }
}

function quickSearch(item) {
  keyword.value = item;
  handleSearch();
}
</script>

<style scoped>
.h-search-box {
  background: var(--h-bg-secondary);
  padding: var(--h-space-6) 0;
  border-bottom: 1px solid var(--h-border-light);
}

.h-search-wrapper {
  max-width: 900px;
}

.h-search-bar {
  display: flex;
  align-items: center;
  background: var(--h-bg-secondary);
  border: 2px solid var(--h-primary);
  border-radius: var(--h-radius-lg);
  padding: var(--h-space-1);
  box-shadow: var(--h-shadow-soft);
  transition: all var(--h-duration-fast) var(--h-ease-out);
}

.h-search-bar:focus-within {
  box-shadow: var(--h-shadow-glow-primary);
}

.h-search-input-group {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 0 var(--h-space-4);
  gap: var(--h-space-3);
}

.h-search-icon {
  width: 20px;
  height: 20px;
  border: 2px solid var(--h-text-tertiary);
  border-radius: 50%;
  position: relative;
}

.h-search-icon::after {
  content: '';
  position: absolute;
  width: 6px;
  height: 2px;
  background: var(--h-text-tertiary);
  bottom: -2px;
  right: -4px;
  transform: rotate(45deg);
}

.h-search-city__icon {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
}

.h-search-city__name {
  font-weight: var(--h-font-weight-medium);
}

.h-search-city__change {
  color: var(--h-text-tertiary);
  font-size: var(--h-font-size-xs);
  cursor: pointer;
  transition: color var(--h-duration-fast) var(--h-ease-out);
}

.h-search-city__change:hover {
  color: var(--h-primary);
}

.h-search-btn {
  height: 44px;
  padding: 0 var(--h-space-8);
  background: var(--h-primary-gradient);
  color: var(--h-text-inverse);
  font-size: var(--h-font-size-base);
  font-weight: var(--h-font-weight-medium);
  border-radius: var(--h-radius-md);
  transition: all var(--h-duration-fast) var(--h-ease-out);
}

.h-search-btn:hover {
  box-shadow: 0 4px 16px rgba(0, 125, 255, 0.3);
}

.h-search-btn:active {
  transform: scale(0.98);
}

.h-hot-search {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--h-space-2);
  margin-top: var(--h-space-4);
  font-size: var(--h-font-size-sm);
}

.h-hot-search__label {
  color: var(--h-text-tertiary);
}

.h-hot-search__item {
  padding: var(--h-space-1) var(--h-space-3);
  background: var(--h-bg-tertiary);
  color: var(--h-text-secondary);
  border-radius: var(--h-radius-full);
  transition: all var(--h-duration-fast) var(--h-ease-out);
  cursor: pointer;
}

.h-hot-search__item:hover {
  background: rgba(0, 125, 255, 0.1);
  color: var(--h-primary);
}

@media (max-width: 640px) {
  .h-search-bar {
    flex-wrap: wrap;
  }
  
  .h-search-input-group {
    width: 100%;
    border-bottom: 1px solid var(--h-border-light);
    padding-bottom: var(--h-space-2);
    margin-bottom: var(--h-space-2);
  }
  
  .h-search-city {
    border-left: none;
    flex: 1;
  }
  
  .h-search-btn {
    flex-shrink: 0;
  }
}

.h-search-input-group input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: var(--h-font-size-base);
  color: var(--h-text-primary);
  padding: var(--h-space-3) 0;
  outline: none;
}

.h-search-input-group input::placeholder {
  color: var(--h-text-tertiary);
}

.h-search-city {
  display: flex;
  align-items: center;
  padding: 0 var(--h-space-4);
  border-left: 1px solid var(--h-border-light);
  color: var(--h-text-primary);
  white-space: nowrap;
  gap: var(--h-space-1);
}
</style>
