// Authenticated Admin API Client

export const adminApi = {
  getHeaders: () => {
    const token = localStorage.getItem('rangmahal_admin_token');
    const headers: HeadersInit = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
  },

  get: async (url: string) => {
    const res = await fetch(url, {
      method: 'GET',
      credentials: 'include',
      headers: adminApi.getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP error ${res.status}`);
    return data;
  },

  post: async (url: string, body: any) => {
    const res = await fetch(url, {
      method: 'POST',
      credentials: 'include',
      headers: adminApi.getHeaders(),
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP error ${res.status}`);
    return data;
  },

  put: async (url: string, body: any) => {
    const res = await fetch(url, {
      method: 'PUT',
      credentials: 'include',
      headers: adminApi.getHeaders(),
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP error ${res.status}`);
    return data;
  },

  delete: async (url: string) => {
    const res = await fetch(url, {
      method: 'DELETE',
      credentials: 'include',
      headers: adminApi.getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP error ${res.status}`);
    return data;
  },

  uploadMedia: async (file: File, altText?: string) => {
    const token = localStorage.getItem('rangmahal_admin_token');
    const formData = new FormData();
    formData.append('file', file);
    if (altText) formData.append('alt_text', altText);

    const headers: HeadersInit = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch('/api/admin/media/upload', {
      method: 'POST',
      credentials: 'include',
      headers,
      body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to upload media.');
    return data;
  }
};
