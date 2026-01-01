import { ref, computed, onMounted, watch } from 'vue';

const theme = ref('light');

export function useTheme() {
  const isDark = computed(() => theme.value === 'dark');
  
  function setTheme(newTheme) {
    if (newTheme !== 'light' && newTheme !== 'dark') {
      newTheme = 'light';
    }
    theme.value = newTheme;
    document.documentElement.setAttribute('data-theme', newTheme);
    try {
      localStorage.setItem('theme', newTheme);
    } catch (e) {
      console.warn('Failed to save theme preference:', e);
    }
  }
  
  function toggleTheme() {
    setTheme(theme.value === 'light' ? 'dark' : 'light');
  }
  
  function initTheme() {
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem('theme');
    } catch (e) {
      console.warn('Failed to read theme preference:', e);
    }
    
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    } else {
      // Check system preference
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(systemPrefersDark ? 'dark' : 'light');
    }
    
    // Listen for system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      // Only auto-switch if user hasn't set a preference
      const userPreference = localStorage.getItem('theme');
      if (!userPreference) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    });
  }
  
  onMounted(() => {
    initTheme();
  });
  
  return { 
    theme, 
    isDark, 
    setTheme, 
    toggleTheme,
    initTheme
  };
}
