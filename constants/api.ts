// API Configuration
export const API_BASE_URL = 'https://bespoke-solutions-backend.onrender.com';

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: '/api/auth/login/',
  REGISTER: '/api/auth/users/',
  LOGOUT: '/api/accounts/logout/',
  FORGOT_PASSWORD: '/api/accounts/forgot-password/',
  RESET_PASSWORD: '/api/accounts/reset-password/',
  
  // User
  USER_PROFILE: '/api/user/profile/',
  
  // Products
  PRODUCTS: '/api/products/products/',
  PRODUCT_DETAIL: (id: string) => `/api/products/${id}/`,
  
  // Orders
  ORDERS: '/api/orders/orders/',
  ORDER_DETAIL: (id: string) => `/api/orders/orders/${id}/`,
  
  // Clients
  CLIENTS: '/api/clients/',
  CLIENT_DETAIL: (id: string) => `/api/clients/${id}/`,
} as const;
