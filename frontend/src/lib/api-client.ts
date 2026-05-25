import axios from "axios";

const getBaseURL = () => {
  const envUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";
  if (typeof window !== "undefined") {
    // Dynamically replace localhost with the current window hostname (e.g., local IP)
    return envUrl.replace("localhost", window.location.hostname);
  }
  return envUrl;
};

export const apiClient = axios.create({
  baseURL: getBaseURL(),
  timeout: 10000
});

