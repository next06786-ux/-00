<template>
  <div id="app">
    <EarthBackground />
    <el-container>
      <el-header>
        <nav-header />
      </el-header>
      <el-main>
        <router-view />
      </el-main>
      <el-footer>
        <p>© 2026 沪少果神应援粉丝会 All Rights Reserved</p>
      </el-footer>
    </el-container>
  </div>
</template>

<script setup>
import NavHeader from './components/NavHeader.vue'
import EarthBackground from './components/EarthBackground.vue'
</script>

<style>
#app {
  min-height: 100vh;
  position: relative;
}
.el-container {
  position: relative;
  z-index: 10;
  min-height: 100vh;
}
.el-header {
  background: rgba(26, 28, 33, 0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 107, 157, 0.3);
  padding: 0;
}
.el-main {
  background: transparent;
  padding: 20px;
}
.el-footer {
  background: rgba(26, 28, 33, 0.9);
  color: #a8abb3;
  text-align: center;
  padding: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
