export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  POST_AUTH_REGISTER: () => API_BASE_URL + "/api/auth/register",
  POST_AUTH_LOGIN: () => API_BASE_URL + "/api/auth/login",
  GET_MEMBERS: () => API_BASE_URL + "/api/members",
  POST_ATTENDANCE_CHECK-IN: () => API_BASE_URL + "/api/attendance/check-in",
  GET_ATTENDANCE_REPORT: () => API_BASE_URL + "/api/attendance/report",
  POST_DONATIONS: () => API_BASE_URL + "/api/donations",
  GET_DONATIONS_REPORT: () => API_BASE_URL + "/api/donations/report",
  GET_EVENTS: () => API_BASE_URL + "/api/events",
  POST_EVENTS_REGISTER: () => API_BASE_URL + "/api/events/register",
  GET_ANNOUNCEMENTS: () => API_BASE_URL + "/api/announcements",
  POST_PRAYER-REQUESTS: () => API_BASE_URL + "/api/prayer-requests",
  GET_MINISTRY-GROUPS: () => API_BASE_URL + "/api/ministry-groups",
  GET_SERVICE-PLANS: () => API_BASE_URL + "/api/service-plans",
  GET_REPORTS_DASHBOARD: () => API_BASE_URL + "/api/reports/dashboard",
  GET_SETTINGS_CHURCH-PROFILE: () => API_BASE_URL + "/api/settings/church-profile",
  PUT_SETTINGS_CHURCH-PROFILE: () => API_BASE_URL + "/api/settings/church-profile",
  PUT_SETTINGS_USER-ROLES: () => API_BASE_URL + "/api/settings/user-roles"
};
