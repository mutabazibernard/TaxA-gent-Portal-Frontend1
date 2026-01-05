// API Service for Tax Agent Portal Frontend
// Base URL configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// Axios-like fetch wrapper
const apiClient = {
  get: async (url, config = {}) => {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
        ...config.headers,
      },
    });
    return handleResponse(response);
  },

  post: async (url, data, config = {}) => {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
        ...config.headers,
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  put: async (url, data, config = {}) => {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
        ...config.headers,
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  delete: async (url, config = {}) => {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
        ...config.headers,
      },
    });
    return handleResponse(response);
  },
};

// Get authorization headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Handle API response
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `HTTP error! status: ${response.status}`);
  }
  
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }
  return response.text();
};

// Authentication API
export const authAPI = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (userData) => apiClient.post('/auth/register', userData),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

// Admin API
export const adminAPI = {
  getAllAgents: () => apiClient.get('/admin/agents'),
  getActiveAgents: () => apiClient.get('/admin/agents/active'),
  getAgentsByStatus: (status) => apiClient.get(`/admin/agents/status/${status}`),
  getDashboardStats: () => apiClient.get('/admin/dashboard/stats'),
  suspendAgent: (agentId) => apiClient.put(`/admin/agents/${agentId}/suspend`),
  activateAgent: (agentId) => apiClient.put(`/admin/agents/${agentId}/activate`),
  revokeAgent: (agentId) => apiClient.put(`/admin/agents/${agentId}/revoke`),
};

// License Application API
export const licenseApplicationAPI = {
  submitApplication: (applicationData) => apiClient.post('/license-applications', applicationData),
  getPendingApplications: () => apiClient.get('/license-applications/pending'),
  getApplicationsByStatus: (status) => apiClient.get(`/license-applications/status/${status}`),
  getApplicationById: (id) => apiClient.get(`/license-applications/${id}`),
  approveApplication: (id, adminId) => apiClient.post(`/license-applications/${id}/approve?adminId=${adminId}`),
  rejectApplication: (id, adminId, reason) => 
    apiClient.post(`/license-applications/${id}/reject?adminId=${adminId}`, { reason }),
};

// Agent API
export const agentAPI = {
  getClients: (agentId) => apiClient.get(`/agent/${agentId}/clients`),
  getActivities: (agentId, limit = 10) => apiClient.get(`/agent/${agentId}/activities?limit=${limit}`),
  getDashboardStats: (agentId) => apiClient.get(`/agent/${agentId}/dashboard/stats`),
  updateLastAccess: (agentClientId) => apiClient.post(`/agent/clients/${agentClientId}/access`),
};

// Taxpayer API
export const taxpayerAPI = {
  getAuthorizedAgents: (taxpayerId) => apiClient.get(`/taxpayer/${taxpayerId}/agents`),
  grantAccess: (taxpayerId, accessData) => apiClient.post(`/taxpayer/${taxpayerId}/grant-access`, accessData),
  revokeAccess: (taxpayerId, agentClientId) => 
    apiClient.delete(`/taxpayer/${taxpayerId}/revoke-access/${agentClientId}`),
  getActivities: (taxpayerId, limit = 10) => apiClient.get(`/taxpayer/${taxpayerId}/activities?limit=${limit}`),
};

// User API
export const userAPI = {
  getUserById: (id) => apiClient.get(`/users/${id}`),
  getUserByEmail: (email) => apiClient.get(`/users/email/${email}`),
  getUserByLicenseId: (licenseId) => apiClient.get(`/users/license/${licenseId}`),
  updateUser: (id, userData) => apiClient.put(`/users/${id}`, userData),
  updateLicenseStatus: (id, status) => apiClient.put(`/users/${id}/license-status?status=${status}`),
};

// Health Check API
export const healthAPI = {
  checkHealth: () => apiClient.get('/health'),
};

// Export all APIs
export default {
  auth: authAPI,
  admin: adminAPI,
  licenseApplication: licenseApplicationAPI,
  agent: agentAPI,
  taxpayer: taxpayerAPI,
  user: userAPI,
  health: healthAPI,
};
