import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
} from "@/types";

export function getAllAreas() {
  // biome-ignore lint/suspicious/noExplicitAny: <f>
  return apiClient<ApiResponse<any>>("/area/all-areas");
}