import axios from "axios";

export const API_BASE =
  process.env.REACT_APP_API_URL || "https://fashionhub-tj47.onrender.com";

const CACHE_PREFIX = "fh_swr_v1:";
const inFlightRequests = new Map();

/**
 * Reads cached JSON payload from localStorage if present.
 */
export function getCachedData(key, maxAgeMs = 1000 * 60 * 30) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    if (maxAgeMs && Date.now() - parsed.ts > maxAgeMs) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

/**
 * Persists JSON payload to localStorage for instant repeat visits.
 */
export function setCachedData(key, data) {
  try {
    localStorage.setItem(
      CACHE_PREFIX + key,
      JSON.stringify({ ts: Date.now(), data })
    );
  } catch {
    // Ignore storage quota / private-browsing errors
  }
}

/**
 * Deduplicates concurrent identical requests across components (e.g. Navbar + Category)
 * and updates localStorage cache when the response resolves.
 */
export async function fetchWithCache(key, url, options = {}) {
  const { cacheable = true, axiosConfig = {} } = options;

  if (inFlightRequests.has(key)) {
    return inFlightRequests.get(key);
  }

  const requestPromise = axios
    .get(`${API_BASE}${url}`, axiosConfig)
    .then((res) => {
      if (cacheable && res?.data !== undefined) {
        setCachedData(key, res.data);
      }
      return res.data;
    })
    .finally(() => {
      inFlightRequests.delete(key);
    });

  inFlightRequests.set(key, requestPromise);
  return requestPromise;
}

/**
 * Clears cached user-specific endpoints when cart/wishlist changes.
 */
export function invalidateCache(key) {
  try {
    localStorage.removeItem(CACHE_PREFIX + key);
  } catch {
    // Ignore
  }
  inFlightRequests.delete(key);
}

/**
 * Builds an image URL safely for uploads or external links.
 */
export function getUploadUrl(filename, subfolder = "") {
  if (!filename) return "";
  if (/^https?:\/\//i.test(filename)) return filename;
  const folderPath = subfolder ? `uploads/${subfolder}` : "uploads";
  return `${API_BASE}/${folderPath}/${filename}`;
}
