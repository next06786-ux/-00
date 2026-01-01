import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

// Import HarmonyOS 5 Design System Styles
import './styles/app.css';

// Initialize theme before mounting
const initTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
};

initTheme();

createApp(App).use(router).mount('#app');
