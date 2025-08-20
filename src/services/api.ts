import axios from "axios";
import { API_CONFIG } from "@/config/api";

// Create axios instance with default configuration
export const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// API response types
export interface ApiResponse<T> {
  code: number;
  result: T;
  type: string;
  message: string;
}

export interface DashboardTiles {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
}

export interface Creator {
  _id: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  affiliate: string;
  host: string;
  creator: string;
  userCount: number;
  revenue: number;
  orderCount: number;
}

export interface DashboardTilesResponse {
  dashboardTiles: DashboardTiles;
  creators: Creator[];
}

export interface CreatorEarning {
  _id: string;
  total: number;
  orderCount: number;
  mangoName: string;
  mangoId: string;
  price: number;
  currency: string;
  recurringType: string;
  description: string;
  zeroCostMango?: boolean;
}

export interface User {
  _id: string;
  total: number;
  orderCount: number;
  orders: Array<{
    mango: string;
    orderId: string;
    orderAmount: number;
    orderDate: string;
    orderStatus: string;
    mangoName: string;
    mangoPrice: number;
    mangoCurrency: string;
    mangoRecurringType: string;
    mangoDescription: string;
    mangoZeroCostMango: boolean;
  }>;
  fan: string;
  fanName: string;
  fanEmail: string;
  fanPhone: number;
  fanProfilePic: string;
  fanCountry: string;
}

export interface Metadata {
  _id: string | null;
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
}
export interface Mango {
  _id: string;
  mangoName: string;
  mangoId: string;
  mangoPrice: number;
  mangoCurrency: string;
  mangoRecurringType: string;
}

export interface MetadataResponse {
  metadata: Metadata;
  mangoes: Mango[];
}

// API methods
export const dashboardApi = {
  getTiles: async (): Promise<DashboardTilesResponse> => {
    const response = await apiClient.get<ApiResponse<DashboardTilesResponse>>(
      API_CONFIG.ENDPOINTS.DASHBOARD_TILES
    );
    return response.data.result;
  },
  getActiveCreators: async (): Promise<Creator[]> => {
    const response = await apiClient.get<ApiResponse<Creator[]>>(
      API_CONFIG.ENDPOINTS.ACTIVE_CREATORS
    );
    return response.data.result;
  },
  getCreatorEarnings: async (creator: string): Promise<CreatorEarning[]> => {
    const response = await apiClient.get<ApiResponse<CreatorEarning[]>>(
      `${API_CONFIG.ENDPOINTS.CREATOR_EARNINGS}?creator=${creator}`
    );
    return response.data.result;
  },
  getUsers: async ({
    creator,
    mango,
    search,
    page,
    limit,
    format,
  }: {
    creator: string;
    mango?: string | string[];
    search?: string;
    page: number;
    limit: number;
    format?: string;
  }): Promise<User[]> => {
    const params: Record<string, string | number> = {
      creator,
      page,
      limit,
    };
    if (mango) {
      if (Array.isArray(mango)) {
        // If it's an array, join with commas
        params["mango"] = mango.join(",");
      } else {
        // If it's a single string
        params["mango"] = mango;
      }
    }
    if (search) {
      params["search"] = search;
    }
    if (format) {
      params["format"] = format;
    }
    const queryString = Object.entries(params)
      .map(([key, value]) => `${key}=${value}`)
      .join("&");
    const response = await apiClient.get<ApiResponse<User[]>>(
      `${API_CONFIG.ENDPOINTS.USERS}?${queryString}`
    );
    return response.data.result;
  },

  getUsersMetadata: async (creator: string): Promise<MetadataResponse> => {
    const response = await apiClient.get<ApiResponse<MetadataResponse>>(
      `${API_CONFIG.ENDPOINTS.USERS_METADATA}?creator=${creator}`
    );
    return response.data.result;
  },
};
