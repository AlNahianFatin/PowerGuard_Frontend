import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  Feeder,
} from "@/types";

export function getAllFeeders() {
  return apiClient<ApiResponse<Feeder[]>>("/feeder/all-feeders");
}