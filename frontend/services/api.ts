
import type { WorkloadItem } from "../src/types";

const API_URL =
  import.meta.env.VITE_API_URL || "https://llm-cost-optimizer-api-dqdx.onrender.com";

export const checkBackend = async () => {
  try {
    const response = await fetch(`${API_URL}/api/health`);

    if (!response.ok) {
      throw new Error("Backend request failed");
    }

    return await response.json();
  } catch (error) {
    console.error("Backend connection error:", error);
    throw error;
  }
};

export async function optimizeCost(workloads: WorkloadItem[]) {
  const response = await fetch(`${API_URL}/api/optimize`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ workloads }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Optimization API failed");
  }

  return data;
}

export async function parseWorkloadDescription(description: string) {
  const response = await fetch(`${API_URL}/api/ai-intake`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ description }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "AI intake failed");
  }

  return data;
}
