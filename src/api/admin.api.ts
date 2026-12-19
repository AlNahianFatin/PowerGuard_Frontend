import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  AdminAnalyticsResponse,
} from "@/types";

export function getAdminAnalytics() {
  return apiClient<ApiResponse<AdminAnalyticsResponse>>("/analytics/admin-analytics");
}