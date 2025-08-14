export const API_CONFIG = {
  // BASE_URL: "http://localhost:6969",
  BASE_URL: "https://api-prod-new.tagmango.com",
  ENDPOINTS: {
    DASHBOARD_TILES: "/edarya/dashboard-tiles",
    ACTIVE_CREATORS: "/edarya/active-creators",
    CREATOR_EARNINGS: "/edarya/creator-earnings",
    USERS: "/edarya/users",
    USERS_METADATA: "/edarya/users-metadata",
  },
} as const;

export const getApiUrl = (endpoint: string) =>
  `${API_CONFIG.BASE_URL}${endpoint}`;
