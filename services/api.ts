
import { Platform } from 'react-native';
import { API_BASE_URL, API_ENDPOINTS } from '../constants/api';

// Token management
async function getAuthToken(): Promise<string | null> {
  try {
    if (Platform.OS === 'web') {
      return localStorage.getItem('bespoke_access_token');
    }

    return null;
  } catch (error) {
    console.error('Unable to retrieve token:', error);
    return null;
  }
}

export async function setAuthToken(token: string): Promise<void> {
  try {
    if (Platform.OS === 'web') {
      localStorage.setItem('bespoke_access_token', token);
    }
  } catch (error) {
    console.error('Unable to save token:', error);
    throw error;
  }
}

export async function removeAuthToken(): Promise<void> {
  try {
    if (Platform.OS === 'web') {
      localStorage.removeItem('bespoke_access_token');
    }
  } catch (error) {
    console.error('Unable to remove token:', error);
  }
}

// Generic API request handler
async function apiRequest(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' = 'GET',
  body?: any,
  headers: Record<string, string> = {}
) {
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultHeaders: Record<string, string> = {
    Accept: 'application/json',
    ...headers,
  };

  if (body !== undefined) {
    defaultHeaders['Content-Type'] = 'application/json';
  }

  // Do not send an old token during login or registration
  const isPublicEndpoint =
    endpoint === API_ENDPOINTS.LOGIN ||
    endpoint === API_ENDPOINTS.REGISTER;

  if (!isPublicEndpoint) {
    const token = await getAuthToken();

    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }
  }

  const config: RequestInit = {
    method,
    headers: defaultHeaders,
  };

  if (
    body !== undefined &&
    ['POST', 'PUT', 'PATCH'].includes(method)
  ) {
    config.body = JSON.stringify(body);
  }

  try {
    console.log('API Request:', method, url);

    const response = await fetch(url, config);
    const responseText = await response.text();

    let responseData: any = {};

    if (responseText) {
      try {
        responseData = JSON.parse(responseText);
      } catch {
        responseData = { message: responseText };
      }
    }

    if (!response.ok) {
      const errorMessage =
        responseData.message ||
        responseData.detail ||
        responseData.error ||
        JSON.stringify(responseData) ||
        `Request failed with status ${response.status}`;

      throw new Error(errorMessage);
    }

    return responseData;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Authentication API
export const authAPI = {
  login: async (email: string, password: string) => {
    return apiRequest(
      API_ENDPOINTS.LOGIN,
      'POST',
      { email, password }
    );
  },

  register: async (userData: {
    full_name: string;
    email: string;
    phone_number: string;
    address: string;
    password: string;
    re_enter_password: string;
  }) => {
    return apiRequest(
      API_ENDPOINTS.REGISTER,
      'POST',
      userData
    );
  },

  logout: async () => {
    try {
      await apiRequest(API_ENDPOINTS.LOGOUT, 'POST');
    } finally {
      await removeAuthToken();
    }
  },

  forgotPassword: async (email: string) => {
    return apiRequest(
      API_ENDPOINTS.FORGOT_PASSWORD,
      'POST',
      { email }
    );
  },

  resetPassword: async (token: string, newPassword: string) => {
    return apiRequest(
      API_ENDPOINTS.RESET_PASSWORD,
      'POST',
      {
        token,
        new_password: newPassword,
      }
    );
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
    return apiRequest(
      API_ENDPOINTS.ORDERS,
      'POST',
      orderData
    );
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
