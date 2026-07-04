import type {
  ExtractFilesResponse,
  ErrorResponseBody,
} from "../types/fileTypes";

const API_BASE = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "") ?? "";

export const extractFromFolder = async (
  folderUrl: string
): Promise<ExtractFilesResponse> => {
  const body = {
    folderUrl: folderUrl.trim(),
  };

  const apiUrl = `${API_BASE}/api/extract`;

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const text = await response.text();
  const json = text ? (JSON.parse(text) as unknown) : null;

  if (!response.ok) {
    const errorPayload = json as ErrorResponseBody | null;
    if (errorPayload && errorPayload.error) {
      const { message } = errorPayload.error;
      throw new Error(message || "Failed to extract files from folder.");
    }

    throw new Error("Unexpected error from server while extracting folder.");
  }

  const data = json as ExtractFilesResponse;
  return data;
};

