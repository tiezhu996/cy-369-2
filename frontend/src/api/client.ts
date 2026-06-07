import { API_BASE_URL } from "../constants/app";
import type { OverviewResponse, EquipmentBoardResponse } from "../types";

export async function fetchOverview(): Promise<OverviewResponse> {
  const response = await fetch(`${API_BASE_URL}/overview`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Overview request failed: ${response.status}`);
  }

  return response.json() as Promise<OverviewResponse>;
}

export async function fetchEquipmentBoard(): Promise<EquipmentBoardResponse> {
  const response = await fetch(`${API_BASE_URL}/equipment/board`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Equipment board request failed: ${response.status}`);
  }

  return response.json() as Promise<EquipmentBoardResponse>;
}
