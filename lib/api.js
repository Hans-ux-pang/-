const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_URL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    const token = typeof window !== 'undefined' 
      ? JSON.parse(localStorage.getItem('auth-storage') || '{}')?.state?.token 
      : null;
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || '请求失败');
    }

    return data;
  }

  async register(email, username, password) {
    return this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, username, password }),
    });
  }

  async login(email, password) {
    return this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async getPosts(page = 1, limit = 20, category = null, search = null) {
    const params = new URLSearchParams({ page, limit });
    if (category && category !== 'all') params.append('category', category);
    if (search) params.append('search', search);
    return this.request(`/api/posts?${params}`);
  }

  async getPost(id) {
    return this.request(`/api/posts/${id}`);
  }

  async createPost(postData) {
    return this.request('/api/posts/create', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  }

  async getComments(postId) {
    return this.request(`/api/comments/${postId}`);
  }

  async getCategories() {
    return this.request('/api/categories');
  }
}

export const api = new ApiService();
