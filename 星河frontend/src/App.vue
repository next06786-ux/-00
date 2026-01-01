<template>
  <div class="app-container" :data-theme="theme">
    <!-- 全局星河背景 -->
    <div class="starfield-bg"></div>
    
    <!-- 太空视角地球效果 -->
    <div class="earth-body"></div>
    <canvas ref="particleCanvas" class="particle-canvas"></canvas>
    <div class="light-beam light-beam--1"></div>
    <div class="light-beam light-beam--2"></div>
    <div class="light-beam light-beam--3"></div>
    
    <NavBar />
    
    <main class="main-content">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page-slide" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>
    
    <footer class="h-footer">
      <div class="h-footer__glow"></div>
      <div class="shell">
        <div class="h-footer__content">
          <div class="h-footer__section">
            <div class="h-footer__brand">
              <div class="h-footer__logo-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M12 6v6l4 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </div>
              <span class="h-footer__logo-text">招聘天地</span>
            </div>
            <p class="h-footer__desc">连接人才与机遇，让求职更简单</p>
            <div class="h-footer__social">
              <a href="#" class="h-footer__social-link" title="微信">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.269-.03-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/></svg>
              </a>
              <a href="#" class="h-footer__social-link" title="微博">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443zm-1.921-4.754c-.104.154-.322.199-.483.099-.161-.101-.209-.315-.104-.473.104-.155.32-.201.484-.101.16.103.208.317.103.475zm.936-.96c-.285.412-.89.591-1.347.399-.449-.19-.591-.656-.303-1.063.287-.41.878-.586 1.333-.401.455.186.604.659.317 1.065zm.433-2.08c-1.177-.31-2.507.266-3.011 1.276-.515 1.022-.035 2.163 1.154 2.536 1.229.386 2.654-.234 3.147-1.369.488-1.103-.066-2.128-1.29-2.443zM20.69 11.39c-.222-.63-.912-.944-1.539-.7-.627.242-.971.94-.749 1.568.221.63.912.943 1.539.7.627-.242.971-.94.749-1.568zm-1.257 3.569c-.892-.275-1.903-.088-2.756.406-.853.494-1.467 1.27-1.678 2.122-.211.852.035 1.65.673 2.182.638.532 1.574.71 2.559.487.985-.223 1.862-.79 2.398-1.551.536-.761.67-1.628.366-2.373-.304-.745-.97-1.273-1.562-1.273zm-.329 2.893c-.104.154-.322.199-.483.099-.161-.101-.209-.315-.104-.473.104-.155.32-.201.484-.101.16.103.208.317.103.475zm.936-.96c-.285.412-.89.591-1.347.399-.449-.19-.591-.656-.303-1.063.287-.41.878-.586 1.333-.401.455.186.604.659.317 1.065z"/></svg>
              </a>
              <a href="#" class="h-footer__social-link" title="邮箱">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              </a>
              <a href="#" class="h-footer__social-link" title="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
            </div>
          </div>
          
          <div class="h-footer__links">
            <div class="h-footer__column">
              <h4>企业服务</h4>
              <a href="#">职位搜索</a>
              <a href="#">新闻资讯</a>
              <a href="#">招聘APP</a>
              <a href="#">企业入驻</a>
            </div>
            <div class="h-footer__column">
              <h4>求职者</h4>
              <a href="#">简历模板</a>
              <a href="#">面试技巧</a>
              <a href="#">薪资查询</a>
              <a href="#">职业规划</a>
            </div>
            <div class="h-footer__column">
              <h4>使用帮助</h4>
              <a href="#">协议与规则</a>
              <a href="#">隐私政策</a>
              <a href="#">防骗指南</a>
              <a href="#">联系客服</a>
            </div>
            <div class="h-footer__column">
              <h4>关于我们</h4>
              <a href="#">公司介绍</a>
              <a href="#">加入我们</a>
              <a href="#">合作伙伴</a>
              <a href="#">媒体报道</a>
            </div>
          </div>
        </div>
        
        <div class="h-footer__bottom">
          <p class="h-footer__copyright">
            © 2025 招聘天地 · 让每一次求职都有收获
          </p>
          <div class="h-footer__legal">
            <a href="#">用户协议</a>
            <a href="#">隐私政策</a>
            <a href="#">法律声明</a>
            <a href="#">网站地图</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import NavBar from './components/NavBar.vue';
import { useTheme } from './composables/useTheme';

const { theme } = useTheme();
const particleCanvas = ref(null);
let animationFrameId = null;

// 粒子系统
function initParticleCanvas() {
  const canvas = particleCanvas.value;
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  
  function resizeCanvas() {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.scale(dpr, dpr);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  const particles = [];
  const orbitalParticles = [];
  
  const earthCenterX = window.innerWidth / 2;
  const earthRadius = Math.min(window.innerWidth * 1.6, 2500);
  const earthTopY = window.innerHeight * 0.55;
  const earthCenterY = earthTopY + earthRadius;
  
  function createEdgeParticles() {
    const count = 150;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 0.75) + (Math.random() * Math.PI * 0.5);
      const radiusOffset = (Math.random() - 0.5) * 40;
      
      particles.push({
        angle: angle,
        radius: earthRadius + radiusOffset,
        size: Math.random() * 2.5 + 0.8,
        alpha: Math.random() * 0.9 + 0.1,
        speed: (Math.random() - 0.5) * 0.0002,
        pulseSpeed: Math.random() * 0.015 + 0.008,
        pulsePhase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.3 ? 
          `rgba(${100 + Math.random() * 100}, ${180 + Math.random() * 50}, 255, ` :
          `rgba(${180 + Math.random() * 50}, ${220 + Math.random() * 35}, 255, `
      });
    }
  }
  
  function createOrbitalParticles() {
    const count = 80;
    for (let i = 0; i < count; i++) {
      const orbitRadius = earthRadius + 30 + Math.random() * 100;
      orbitalParticles.push({
        angle: Math.random() * Math.PI * 2,
        orbitRadius: orbitRadius,
        size: Math.random() * 1.8 + 0.4,
        alpha: Math.random() * 0.7 + 0.2,
        speed: 0.0003 + Math.random() * 0.0008,
        trail: []
      });
    }
  }
  
  createEdgeParticles();
  createOrbitalParticles();
  
  function animate() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    
    particles.forEach(p => {
      p.angle += p.speed;
      p.pulsePhase += p.pulseSpeed;
      
      const x = earthCenterX + Math.cos(p.angle) * p.radius;
      const y = earthCenterY - Math.sin(p.angle) * p.radius;
      
      if (y < earthTopY + 250 && y > 0) {
        const pulse = 0.5 + Math.sin(p.pulsePhase) * 0.5;
        const currentAlpha = p.alpha * pulse;
        
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, p.size * 4);
        gradient.addColorStop(0, p.color + currentAlpha + ')');
        gradient.addColorStop(0.4, p.color + (currentAlpha * 0.4) + ')');
        gradient.addColorStop(1, p.color + '0)');
        
        ctx.beginPath();
        ctx.arc(x, y, p.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + currentAlpha + ')';
        ctx.fill();
      }
    });
    
    orbitalParticles.forEach(p => {
      p.angle += p.speed;
      
      const x = earthCenterX + Math.cos(p.angle) * p.orbitRadius;
      const y = earthCenterY - Math.sin(p.angle) * p.orbitRadius;
      
      if (y < earthTopY + 200 && y > 0) {
        p.trail.push({ x, y, alpha: p.alpha });
        if (p.trail.length > 10) p.trail.shift();
        
        p.trail.forEach((t, i) => {
          const trailAlpha = t.alpha * (i / p.trail.length) * 0.4;
          ctx.beginPath();
          ctx.arc(t.x, t.y, p.size * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(150, 200, 255, ${trailAlpha})`;
          ctx.fill();
        });
        
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 220, 255, ${p.alpha})`;
        ctx.fill();
      }
    });
    
    animationFrameId = requestAnimationFrame(animate);
  }
  
  animate();
}

onMounted(() => {
  initParticleCanvas();
});

onUnmounted(() => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
});
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* ===== 全局星河背景 ===== */
.starfield-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  background: #000000;
  overflow: hidden;
}

.starfield-bg::before,
.starfield-bg::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
}

.starfield-bg::before {
  background-image: 
    radial-gradient(1px 1px at 20px 30px, white, transparent),
    radial-gradient(1px 1px at 40px 70px, rgba(255,255,255,0.8), transparent),
    radial-gradient(1px 1px at 50px 160px, rgba(255,255,255,0.6), transparent),
    radial-gradient(1px 1px at 90px 40px, white, transparent),
    radial-gradient(1px 1px at 130px 80px, rgba(255,255,255,0.7), transparent),
    radial-gradient(1px 1px at 160px 120px, white, transparent),
    radial-gradient(1.5px 1.5px at 200px 50px, rgba(255,255,255,0.9), transparent),
    radial-gradient(1px 1px at 250px 180px, white, transparent),
    radial-gradient(1px 1px at 300px 90px, rgba(255,255,255,0.8), transparent),
    radial-gradient(1.5px 1.5px at 350px 140px, white, transparent),
    radial-gradient(1px 1px at 60px 110px, rgba(255,255,255,0.7), transparent),
    radial-gradient(1px 1px at 180px 60px, white, transparent),
    radial-gradient(1px 1px at 280px 140px, rgba(255,255,255,0.6), transparent),
    radial-gradient(1.5px 1.5px at 320px 30px, rgba(255,255,255,0.9), transparent),
    radial-gradient(1px 1px at 370px 100px, white, transparent);
  background-repeat: repeat;
  background-size: 400px 200px;
  animation: starfieldMove 120s linear infinite;
  opacity: 0.9;
}

.starfield-bg::after {
  background-image: 
    radial-gradient(2px 2px at 100px 50px, #4da6ff, transparent),
    radial-gradient(2px 2px at 200px 150px, #00c4cc, transparent),
    radial-gradient(2.5px 2.5px at 300px 100px, #8b5cf6, transparent),
    radial-gradient(2px 2px at 400px 200px, #ff6b35, transparent),
    radial-gradient(3px 3px at 500px 80px, #00b578, transparent),
    radial-gradient(2px 2px at 150px 180px, #ff69b4, transparent),
    radial-gradient(2.5px 2.5px at 350px 50px, #ffd700, transparent),
    radial-gradient(2px 2px at 450px 140px, #00d4ff, transparent),
    radial-gradient(3px 3px at 250px 90px, #a855f7, transparent),
    radial-gradient(2px 2px at 550px 160px, #22d3ee, transparent);
  background-repeat: repeat;
  background-size: 600px 300px;
  animation: starfieldMove 180s linear infinite reverse;
  opacity: 0.7;
}

@keyframes starfieldMove {
  from { transform: translateY(0) translateX(0); }
  to { transform: translateY(-200px) translateX(-100px); }
}

/* ===== 地球本体 ===== */
.earth-body {
  position: fixed;
  top: 55vh;
  left: 50%;
  transform: translateX(-50%);
  width: 320vw;
  height: 320vw;
  max-width: 5000px;
  max-height: 5000px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 0%,
    rgba(15, 30, 60, 0.5) 0%,
    rgba(8, 20, 45, 0.4) 15%,
    rgba(5, 12, 30, 0.3) 30%,
    rgba(2, 6, 18, 0.2) 50%,
    rgba(0, 0, 0, 0.1) 70%,
    transparent 90%
  );
  box-shadow:
    inset 0 1px 0 0 rgba(180, 220, 255, 0.9),
    inset 0 2px 0 0 rgba(140, 200, 255, 0.7),
    inset 0 4px 20px -2px rgba(100, 180, 255, 0.6),
    inset 0 8px 40px -4px rgba(80, 160, 255, 0.4),
    inset 0 15px 80px -8px rgba(60, 140, 255, 0.3),
    inset 0 30px 150px -15px rgba(50, 120, 220, 0.2),
    inset 0 60px 250px -30px rgba(40, 100, 200, 0.15),
    inset 0 100px 400px -50px rgba(30, 80, 180, 0.1),
    inset 0 150px 600px -75px rgba(25, 60, 150, 0.06);
  z-index: 1;
  pointer-events: none;
}

.earth-body::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-image: 
    radial-gradient(1.5px 1.5px at 8% 3%, rgba(120, 200, 255, 0.9), transparent),
    radial-gradient(1px 1px at 12% 5%, rgba(100, 180, 255, 0.7), transparent),
    radial-gradient(2px 2px at 18% 2%, rgba(150, 220, 255, 1), transparent),
    radial-gradient(1px 1px at 25% 4%, rgba(100, 180, 255, 0.8), transparent),
    radial-gradient(1.5px 1.5px at 32% 3%, rgba(80, 160, 255, 0.6), transparent),
    radial-gradient(2px 2px at 40% 2%, rgba(140, 210, 255, 0.9), transparent),
    radial-gradient(1px 1px at 48% 4%, rgba(100, 180, 255, 0.7), transparent),
    radial-gradient(1.5px 1.5px at 55% 3%, rgba(120, 200, 255, 0.8), transparent),
    radial-gradient(1px 1px at 62% 5%, rgba(80, 160, 255, 0.6), transparent),
    radial-gradient(2px 2px at 70% 2%, rgba(150, 220, 255, 1), transparent),
    radial-gradient(1px 1px at 78% 4%, rgba(100, 180, 255, 0.7), transparent),
    radial-gradient(1.5px 1.5px at 85% 3%, rgba(120, 200, 255, 0.8), transparent),
    radial-gradient(1px 1px at 92% 5%, rgba(80, 160, 255, 0.6), transparent);
  background-size: 100% 100%;
  animation: particleShimmer 4s ease-in-out infinite;
  opacity: 0.9;
}

.earth-body::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 0%,
    transparent 0%,
    transparent 30%,
    rgba(0, 0, 0, 0.2) 50%,
    rgba(0, 0, 0, 0.5) 70%,
    rgba(0, 0, 0, 0.8) 100%
  );
}

@keyframes particleShimmer {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 0.9; }
}

/* ===== 粒子Canvas层 ===== */
.particle-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}

/* ===== 天际线光晕层 ===== */
.light-beam {
  position: fixed;
  top: 55vh;
  left: 50%;
  transform: translateX(-50%);
  width: 320vw;
  height: 320vw;
  max-width: 5000px;
  max-height: 5000px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}

.light-beam--1 {
  box-shadow: 
    inset 0 1px 0 0 rgba(200, 230, 255, 1),
    inset 0 2px 0 0 rgba(150, 200, 255, 1),
    inset 0 4px 15px -2px rgba(100, 180, 255, 0.9),
    0 -2px 8px rgba(200, 230, 255, 1),
    0 -6px 20px rgba(150, 200, 255, 0.9),
    0 -15px 45px rgba(100, 180, 255, 0.7),
    0 -30px 80px rgba(80, 160, 255, 0.5),
    0 -50px 120px rgba(60, 140, 255, 0.3);
  animation: coreGlow 3s ease-in-out infinite;
}

.light-beam--2 {
  box-shadow: 
    inset 0 8px 0 0 rgba(80, 160, 255, 0.5),
    inset 0 15px 40px -8px rgba(60, 140, 255, 0.4),
    0 -30px 60px rgba(80, 160, 255, 0.4),
    0 -60px 120px rgba(60, 140, 255, 0.3),
    0 -100px 180px rgba(40, 120, 255, 0.2);
  animation: innerGlow 4s ease-in-out infinite 0.3s;
}

.light-beam--3 {
  box-shadow: 
    inset 0 20px 0 0 rgba(60, 130, 220, 0.35),
    inset 0 40px 80px -20px rgba(50, 120, 210, 0.25),
    0 -80px 160px rgba(60, 130, 220, 0.35),
    0 -140px 280px rgba(50, 120, 210, 0.25),
    0 -220px 400px rgba(40, 110, 200, 0.15),
    0 -320px 550px rgba(30, 90, 180, 0.08);
  animation: midGlow 5s ease-in-out infinite 0.6s;
  filter: blur(2px);
}

@keyframes coreGlow {
  0%, 100% { opacity: 1; filter: brightness(1); }
  50% { opacity: 0.92; filter: brightness(1.15); }
}

@keyframes innerGlow {
  0%, 100% { opacity: 0.95; }
  50% { opacity: 1; }
}

@keyframes midGlow {
  0%, 100% { opacity: 0.9; }
  33% { opacity: 1; }
  66% { opacity: 0.95; }
}

.main-content {
  flex: 1;
  position: relative;
  z-index: 10;
}

/* ===== 页面切换过渡动画 ===== */
:global(.page-slide-enter-active) {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

:global(.page-slide-leave-active) {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

:global(.page-slide-enter-from) {
  opacity: 0;
  transform: translateY(30px);
}

:global(.page-slide-leave-to) {
  opacity: 0;
  transform: translateY(-20px);
}

/* 淡入淡出备选方案 */
:global(.page-fade-enter-active),
:global(.page-fade-leave-active) {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

:global(.page-fade-enter-from),
:global(.page-fade-leave-to) {
  opacity: 0;
  transform: scale(0.98);
}

/* ===== HarmonyOS 5 风格 Footer ===== */
.h-footer {
  background: linear-gradient(180deg, 
    rgba(8, 15, 30, 0.95) 0%, 
    rgba(5, 10, 25, 0.98) 50%,
    rgba(2, 5, 15, 1) 100%
  );
  border-top: 1px solid rgba(100, 180, 255, 0.15);
  padding: 60px 0 32px;
  margin-top: 80px;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

/* 顶部发光线 */
.h-footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, 
    transparent 0%, 
    rgba(100, 180, 255, 0.5) 20%,
    rgba(139, 92, 246, 0.5) 50%,
    rgba(100, 180, 255, 0.5) 80%,
    transparent 100%
  );
}

/* 背景光晕效果 */
.h-footer__glow {
  position: absolute;
  top: -100px;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 300px;
  background: radial-gradient(ellipse at center, 
    rgba(100, 180, 255, 0.08) 0%, 
    rgba(139, 92, 246, 0.04) 40%,
    transparent 70%
  );
  pointer-events: none;
  filter: blur(40px);
}

.h-footer__content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  margin-bottom: 48px;
}

@media (min-width: 768px) {
  .h-footer__content {
    grid-template-columns: 280px 1fr;
    gap: 60px;
  }
}

.h-footer__section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.h-footer__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.h-footer__logo-icon {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, 
    rgba(100, 180, 255, 0.2) 0%, 
    rgba(139, 92, 246, 0.2) 100%
  );
  border: 1px solid rgba(100, 180, 255, 0.3);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 
    0 4px 20px rgba(100, 180, 255, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.h-footer__logo-icon:hover {
  transform: scale(1.05);
  box-shadow: 
    0 6px 30px rgba(100, 180, 255, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

.h-footer__logo-icon svg {
  width: 24px;
  height: 24px;
  color: rgba(150, 200, 255, 0.9);
}

.h-footer__logo-text {
  font-size: 22px;
  font-weight: 700;
  background: linear-gradient(135deg, 
    rgba(180, 220, 255, 1) 0%, 
    rgba(139, 92, 246, 0.9) 50%,
    rgba(100, 180, 255, 1) 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 1px;
}

.h-footer__desc {
  color: rgba(180, 200, 230, 0.7);
  font-size: 14px;
  line-height: 1.6;
  max-width: 260px;
}

.h-footer__social {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

.h-footer__social-link {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(100, 180, 255, 0.08);
  border: 1px solid rgba(100, 180, 255, 0.15);
  border-radius: 12px;
  color: rgba(150, 200, 255, 0.7);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.h-footer__social-link svg {
  width: 18px;
  height: 18px;
  position: relative;
  z-index: 1;
  transition: transform 0.3s ease;
}

.h-footer__social-link::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, 
    rgba(100, 180, 255, 0.3) 0%, 
    rgba(139, 92, 246, 0.3) 100%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  border-radius: 11px;
}

.h-footer__social-link:hover {
  color: rgba(220, 240, 255, 1);
  transform: translateY(-4px);
  border-color: rgba(100, 180, 255, 0.4);
  box-shadow: 
    0 8px 25px rgba(100, 180, 255, 0.2),
    0 0 20px rgba(100, 180, 255, 0.1);
}

.h-footer__social-link:hover::before {
  opacity: 1;
}

.h-footer__social-link:hover svg {
  transform: scale(1.1);
}

.h-footer__links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
}

@media (min-width: 768px) {
  .h-footer__links {
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }
}

.h-footer__column h4 {
  font-size: 15px;
  font-weight: 600;
  color: rgba(200, 220, 255, 0.95);
  margin-bottom: 20px;
  position: relative;
  padding-bottom: 12px;
}

.h-footer__column h4::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 24px;
  height: 2px;
  background: linear-gradient(90deg, 
    rgba(100, 180, 255, 0.8) 0%, 
    rgba(139, 92, 246, 0.6) 100%
  );
  border-radius: 1px;
}

.h-footer__column a {
  display: block;
  font-size: 13px;
  color: rgba(160, 180, 210, 0.7);
  padding: 8px 0;
  transition: all 0.25s ease;
  position: relative;
}

.h-footer__column a::before {
  content: '';
  position: absolute;
  left: -12px;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 4px;
  background: rgba(100, 180, 255, 0.6);
  border-radius: 50%;
  opacity: 0;
  transition: all 0.25s ease;
}

.h-footer__column a:hover {
  color: rgba(150, 200, 255, 1);
  transform: translateX(8px);
}

.h-footer__column a:hover::before {
  opacity: 1;
  left: -8px;
}

.h-footer__bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding-top: 32px;
  border-top: 1px solid rgba(100, 180, 255, 0.1);
}

@media (min-width: 768px) {
  .h-footer__bottom {
    flex-direction: row;
    justify-content: space-between;
  }
}

.h-footer__copyright {
  font-size: 13px;
  color: rgba(140, 160, 190, 0.6);
  letter-spacing: 0.3px;
}

.h-footer__legal {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
}

.h-footer__legal a {
  font-size: 12px;
  color: rgba(140, 160, 190, 0.5);
  padding: 6px 12px;
  border-radius: 6px;
  transition: all 0.25s ease;
  background: rgba(100, 180, 255, 0.03);
  border: 1px solid transparent;
}

.h-footer__legal a:hover {
  color: rgba(150, 200, 255, 0.9);
  background: rgba(100, 180, 255, 0.08);
  border-color: rgba(100, 180, 255, 0.15);
}
</style>
