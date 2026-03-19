// ── BASE URL ──
const API_URL = 'http://localhost:5000/api';

// ── HELPER: Get token from localStorage ──
const getToken = () => localStorage.getItem('token');

// ── HELPER: Save login data ──
const saveAuth = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

// ── HELPER: Get logged in user ──
const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// ── HELPER: Logout ──
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
};

// ── HELPER: Authenticated fetch ──
const authFetch = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers
  };
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });
  return response.json();
};

// ══════════════════════════════════
// AUTH
// ══════════════════════════════════

const Auth = {
  register: (data) => authFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  login: (data) => authFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data)
  })
};

// ══════════════════════════════════
// PROVIDERS
// ══════════════════════════════════

const Providers = {
  getAll: () => authFetch('/providers'),

  getById: (id) => authFetch(`/providers/${id}`),

  getMyProfile: () => authFetch('/providers/me/profile'),

  create: (data) => authFetch('/providers', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  update: (data) => authFetch('/providers', {
    method: 'PUT',
    body: JSON.stringify(data)
  })
};

// ══════════════════════════════════
// SEARCH
// ══════════════════════════════════

const Search = {
  query: (q = '', category = 'All') => {
    let url = '/search?';
    if (q) url += `q=${encodeURIComponent(q)}&`;
    if (category !== 'All') url += `category=${encodeURIComponent(category)}`;
    return authFetch(url);
  }
};

// ══════════════════════════════════
// SERVICES
// ══════════════════════════════════

const Services = {
  getByProvider: (provider_id) => authFetch(`/services/${provider_id}`),

  add: (data) => authFetch('/services', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  update: (service_id, data) => authFetch(`/services/${service_id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),

  delete: (service_id) => authFetch(`/services/${service_id}`, {
    method: 'DELETE'
  })
};

// ══════════════════════════════════
// REVIEWS
// ══════════════════════════════════

const Reviews = {
  getByProvider: (provider_id) => authFetch(`/reviews/${provider_id}`),

  submit: (provider_id, data) => authFetch(`/reviews/${provider_id}`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  delete: (review_id) => authFetch(`/reviews/${review_id}/delete`, {
    method: 'DELETE'
  })
};

// ══════════════════════════════════
// GALLERY
// ══════════════════════════════════

const Gallery = {
  getByProvider: (provider_id) => authFetch(`/gallery/${provider_id}`),

  upload: (formData) => {
    const token = getToken();
    return fetch(`${API_URL}/gallery/upload`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    }).then(res => res.json());
  },

  uploadProfilePhoto: (formData) => {
    const token = getToken();
    return fetch(`${API_URL}/gallery/profile-photo`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    }).then(res => res.json());
  },

  delete: (image_id) => authFetch(`/gallery/${image_id}`, {
    method: 'DELETE'
  })
};