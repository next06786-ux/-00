// 开发模式下直连后端，避免代理未生效导致 404
// 生产模式下使用空字符串，因为前后端同域
const baseUrl = import.meta.env.VITE_API_BASE || (import.meta.env.DEV ? 'http://localhost:8081' : '');

function getAuthHeaders() {
  try {
    const raw = localStorage.getItem('auth');
    if (!raw) return {};
    const data = JSON.parse(raw);
    if (!data?.token) return {};
    return { Authorization: `Bearer ${data.token}` };
  } catch (error) {
    return {};
  }
}

async function api(path, options = {}) {
  try {
    const url = `${baseUrl}${path}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
        ...(options.headers || {})
      },
      ...options
    });

    const text = await response.text();
    if (response.status === 401) {
      localStorage.removeItem('auth');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/ui/login') {
        window.location.href = '/login';
      }
      throw new Error('未登录或会话已过期');
    }
    if (!response.ok) {
      // 尝试解析错误信息
      let errorMsg = text || 'Request failed';
      try {
        const errorJson = JSON.parse(text);
        if (errorJson.message) {
          errorMsg = errorJson.message;
        } else if (errorJson.error) {
          errorMsg = errorJson.error;
        }
      } catch (e) {
        // 如果不是JSON，使用原始文本
      }
      throw new Error(errorMsg);
    }
    if (!text) {
      return null;
    }
    try {
      return JSON.parse(text);
    } catch (error) {
      return text;
    }
  } catch (error) {
    // 捕获网络错误（如Failed to fetch）
    if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
      throw new Error('无法连接到服务器，请检查后端服务是否运行在 http://localhost:8081');
    }
    throw error;
  }
}

function formatJson(value) {
  if (value == null) {
    return '';
  }
  if (typeof value === 'string') {
    return value;
  }
  return JSON.stringify(value, null, 2);
}

export { api, formatJson };
