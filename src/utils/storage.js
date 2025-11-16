// LocalStorage utilities for persisting job data

const STORAGE_KEY = "jobShopScheduler_jobs";

/**
 * Save jobs to localStorage
 * @param {Array} jobs - Array of job objects
 */
export function saveJobsToStorage(jobs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  } catch (error) {
    console.error("Failed to save jobs to localStorage:", error);
  }
}

/**
 * Load jobs from localStorage
 * @returns {Array} - Array of job objects or empty array
 */
export function loadJobsFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Failed to load jobs from localStorage:", error);
    return [];
  }
}

/**
 * Clear jobs from localStorage
 */
export function clearJobsFromStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear jobs from localStorage:", error);
  }
}
