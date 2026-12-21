import type { WorkloadItem } from "../src/types";

const API_URL = "http://localhost:5000";

export const checkBackend = async () => {
  try {
    const response = await fetch(`${API_URL}/api/health`);

    if (!response.ok) {
      throw new Error("Backend request failed");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Backend connection error:", error);
    throw error;
  }
};

export async function optimizeCost(workloads: WorkloadItem[]) {
  const response = await fetch(
    "http://localhost:5000/api/optimize",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ workloads }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Optimization API failed");
  }

  return data;
}

export async function parseWorkloadDescription(
  description: string
) {
  const response = await fetch(
    "http://localhost:5000/api/ai-intake",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ description }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "AI intake failed"
    );
  }

  return data;
}