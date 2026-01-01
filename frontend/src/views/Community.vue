<template>
  <div class="community-page">
    <h1 class="page-title">💬 粉丝社区</h1>
    
    <!-- 发帖区域 -->
    <div class="post-form glass-card" v-if="userStore.isLoggedIn">
      <div class="form-header">
        <el-avatar :size="45">{{ userStore.user?.username?.charAt(0) || '?' }}</el-avatar>
        <span class="user-name">{{ userStore.user?.username || '用户' }}</span>
      </div>
      <el-input 
        v-model="newPost.title" 
        placeholder="帖子标题（可选）" 
        class="title-input" 
      />
      <el-input 
        v-model="newPost.content" 
        type="textarea" 
        :rows="4" 
        placeholder="分享你的想法..." 
        class="content-input"
      />
      <div class="form-actions">
        <el-button type="primary" @click="submitPost" :disabled="!newPost.content.trim()">
          ✨ 发布动态
        </el-button>
      </div>
    </div>
    
    <div class="login-tip glass-card" v-else>
      <p>💡 请<router-link to="/login">登录</router-link>后发帖参与讨论</p>
    </div>
    
    <!-- 帖子列表 -->
    <div class="posts-list">
      <div v-for="post in posts" :key="post.id" class="post-card glass-card">
        <div class="post-header">
          <el-avatar :size="48" class="avatar">{{ post.author?.charAt(0) }}</el-avatar>
          <div class="post-info">
            <span class="author">{{ post.author }}</span>
            <span class="time">{{ post.time }}</span>
          </div>
        </div>
        
        <h3 v-if="post.title" class="post-title">{{ post.title }}</h3>
        <p class="post-content">{{ post.content }}</p>
        
        <div class="post-actions">
          <el-button type="text" @click="likePost(post)" class="action-btn">
            <span class="action-icon">👍</span>
            <span class="action-count">{{ post.likes }}</span>
          </el-button>
          <el-button type="text" @click="toggleComments(post)" class="action-btn">
            <span class="action-icon">💬</span>
            <span class="action-count">{{ post.comments?.length || 0 }}</span>
          </el-button>
          <el-button type="text" class="action-btn">
            <span class="action-icon">🔗</span>
            <span>分享</span>
          </el-button>
        </div>
        
        <!-- 评论区 -->
        <div v-if="post.showComments" class="comments-section">
          <div v-for="comment in post.comments" :key="comment.id" class="comment-item">
            <el-avatar :size="32">{{ comment.author?.charAt(0) }}</el-avatar>
            <div class="comment-content">
              <span class="comment-author">{{ comment.author }}</span>
              <p>{{ comment.content }}</p>
            </div>
          </div>
          <div class="comment-input">
            <el-input 
              v-model="post.newComment" 
              placeholder="写评论..." 
              @keyup.enter="addComment(post)"
            >
              <template #append>
                <el-button @click="addComment(post)">发送</el-button>
              </template>
            </el-input>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '../stores/user'
import api from '../api'

const userStore = useUserStore()
const posts = ref([])
const newPost = reactive({ title: '', content: '' })

onMounted(async () => {
  try {
    const res = await api.get('/posts')
    posts.value = res.data
  } catch {
    posts.value = [
      { 
        id: 1, 
        author: '小粉丝', 
        title: '今天的演出太棒了！', 
        content: '现场气氛超级好，大家一起喊口号的时候真的很感动！舞台效果也太震撼了，期待下次演出！', 
        time: '2小时前', 
        likes: 128, 
        comments: [
          { id: 1, author: '路人甲', content: '同感！现场真的太燃了！' },
          { id: 2, author: '应援达人', content: '下次一起去！' }
        ], 
        showComments: false, 
        newComment: '' 
      },
      { 
        id: 2, 
        author: '应援组长', 
        title: '下周活动安排', 
        content: '下周六有线下应援活动，大家记得报名参加哦！地点在市中心广场，我们准备了很多惊喜～', 
        time: '5小时前', 
        likes: 89, 
        comments: [], 
        showComments: false, 
        newComment: '' 
      },
      { 
        id: 3, 
        author: '新粉报道', 
        title: '', 
        content: '刚入坑，请问大家有什么推荐的入门视频吗？想更多了解偶像！', 
        time: '1天前', 
        likes: 56, 
        comments: [
          { id: 3, author: '老粉丝', content: '推荐看出道舞台，超级惊艳！' }
        ], 
        showComments: false, 
        newComment: '' 
      }
    ]
  }
})

const submitPost = async () => {
  if (!newPost.content.trim()) return
  try {
    await api.post('/posts', newPost)
    posts.value.unshift({ 
      id: Date.now(), 
      author: userStore.user?.username, 
      title: newPost.title, 
      content: newPost.content, 
      time: '刚刚', 
      likes: 0, 
      comments: [], 
      showComments: false, 
      newComment: '' 
    })
    newPost.title = ''
    newPost.content = ''
  } catch {}
}

const likePost = (post) => { post.likes++ }
const toggleComments = (post) => { post.showComments = !post.showComments }
const addComment = (post) => {
  if (!post.newComment?.trim()) return
  post.comments.push({ id: Date.now(), author: userStore.user?.username || '匿名', content: post.newComment })
  post.newComment = ''
}
</script>

<style scoped>
.community-page {
  padding: 30px;
  max-width: 800px;
  margin: 0 auto;
}

.page-title {
  font-size: 36px;
  margin-bottom: 30px;
  background: linear-gradient(135deg, #ff6b9d 0%, #ffd700 50%, #ff6b9d 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: titleShine 3s ease-in-out infinite;
}

@keyframes titleShine {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

/* 发帖表单 */
.post-form {
  padding: 25px;
  margin-bottom: 30px;
}

.form-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.user-name {
  color: #fff;
  font-weight: 600;
}

.title-input {
  margin-bottom: 15px;
}

.content-input {
  margin-bottom: 15px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
}

/* 登录提示 */
.login-tip {
  padding: 25px;
  margin-bottom: 30px;
  text-align: center;
}

.login-tip p {
  color: rgba(200, 210, 230, 0.8);
  font-size: 16px;
}

.login-tip a {
  color: #ff6b9d;
  font-weight: 600;
}

/* 帖子卡片 */
.post-card {
  padding: 25px;
  margin-bottom: 20px;
}

.post-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.avatar {
  background: linear-gradient(135deg, #ff6b9d 0%, #c44569 100%) !important;
  box-shadow: 0 4px 15px rgba(255, 107, 157, 0.4);
}

.post-info {
  display: flex;
  flex-direction: column;
}

.author {
  color: #fff;
  font-weight: 600;
  font-size: 16px;
}

.time {
  color: rgba(200, 210, 230, 0.5);
  font-size: 13px;
}

.post-title {
  color: #fff;
  font-size: 20px;
  margin-bottom: 12px;
}

.post-content {
  color: rgba(200, 210, 230, 0.85);
  font-size: 15px;
  line-height: 1.7;
  margin-bottom: 20px;
}

/* 操作按钮 */
.post-actions {
  display: flex;
  gap: 20px;
  padding-top: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  color: rgba(200, 210, 230, 0.7) !important;
  transition: all 0.3s ease;
}

.action-btn:hover {
  color: #ff6b9d !important;
}

.action-icon {
  font-size: 18px;
}

.action-count {
  font-size: 14px;
}

/* 评论区 */
.comments-section {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.comment-item {
  display: flex;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.comment-content {
  flex: 1;
}

.comment-author {
  color: #ff6b9d;
  font-weight: 600;
  font-size: 14px;
}

.comment-content p {
  color: rgba(200, 210, 230, 0.8);
  font-size: 14px;
  margin-top: 4px;
}

.comment-input {
  margin-top: 15px;
}

/* 毛玻璃卡片 */
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.glass-card:hover {
  background: rgba(255, 255, 255, 0.07);
  border-color: rgba(100, 180, 255, 0.2);
}
</style>
