import { API_BASE_URL, API_ENDPOINTS } from '../constants/api';

// Generic API request handler
async function apiRequest(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' = 'GET',
  body?: any,
  headers: Record<string, string> = {}
) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...headers,
  };

  // Add auth token if available
  const token = await getAuthToken();
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    method,
    headers: defaultHeaders,
  };

  if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log('Error response text:', errorText);
      let errorMessage = `HTTP error! status: ${response.status}`;
      
      try {
        const errorData = JSON.parse(errorText);
        console.log('Error response JSON:', errorData);
        errorMessage = errorData.message || errorData.detail || errorData.error || JSON.stringify(errorData);
      } catch (e) {
        errorMessage = errorText || errorMessage;
      }
      
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Token management
async function getAuthToken(): Promise<string | null> {
  // In a real app, you'd use AsyncStorage or SecureStore
  // For now, return null
  return null;
}

export async function setAuthToken(token: string): Promise<void> {
  // In a real app, you'd use AsyncStorage or SecureStore
  // For now, this is a placeholder
  console.log('Token set:', token);
}

export async function removeAuthToken(): Promise<void> {
  // In a real app, you'd use AsyncStorage or SecureStore
  // For now, this is a placeholder
  console.log('Token removed');
}

// Authentication API
export const authAPI = {
  login: async (email: string, password: string) => {
    return apiRequest(API_ENDPOINTS.LOGIN, 'POST', { email, password });
  },

  register: async (userData: {
    full_name: string;
    email: string;
    phone_number: string;
    address: string;
    password: string;
    re_enter_password: string;
  }) => {
    return apiRequest(API_ENDPOINTS.REGISTER, 'POST', userData);
  },

  logout: async () => {
    return apiRequest(API_ENDPOINTS.LOGOUT, 'POST');
  },

  forgotPassword: async (email: string) => {
    return apiRequest(API_ENDPOINTS.FORGOT_PASSWORD, 'POST', { email });
  },

  resetPassword: async (token: string, newPassword: string) => {
    return apiRequest(API_ENDPOINTS.RESET_PASSWORD, 'POST', { token, new_password: newPassword });
  },
};

// Products API
export const productsAPI = {
  getProducts: async () => {
    return apiRequest(API_ENDPOINTS.PRODUCTS, 'GET');
  },

  getProduct: async (id: string) => {
    return apiRequest(API_ENDPOINTS.PRODUCT_DETAIL(id), 'GET');
  },
};

// Orders API
export const ordersAPI = {
  getOrders: async () => {
    return apiRequest(API_ENDPOINTS.ORDERS, 'GET');
  },

  getOrder: async (id: string) => {
    return apiRequest(API_ENDPOINTS.ORDER_DETAIL(id), 'GET');
  },

  createOrder: async (orderData: any) => {
    return apiRequest(API_ENDPOINTS.ORDERS, 'POST', orderData);
  },
};

// Clients API
export const clientsAPI = {
  getClients: async () => {
    return apiRequest(API_ENDPOINTS.CLIENTS, 'GET');
  },

  getClient: async (id: string) => {
    return apiRequest(API_ENDPOINTS.CLIENT_DETAIL(id), 'GET');
  },
};
