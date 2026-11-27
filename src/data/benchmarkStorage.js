const STORAGE_KEY = "aoa-sorting-benchmark-results-v1";

export const BENCHMARK_RESULTS_UPDATED_EVENT = "benchmark-results-updated";

function notifyBenchmarkResultsUpdated() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(BENCHMARK_RESULTS_UPDATED_EVENT));
  }
}

export function loadBenchmarkResults() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return {};
    }

    const parsed = JSON.parse(raw);

    return parsed &&
      typeof parsed === "object" &&
      !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {};
  }
}

export function saveBenchmarkResults(results) {
  try {
    if (Object.keys(results).length === 0) {
      localStorage.removeItem(STORAGE_KEY);
      notifyBenchmarkResultsUpdated();
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(results)
    );
    notifyBenchmarkResultsUpdated();
  } catch {
    // The benchmark still works if browser storage is unavailable.
    // The Results page already provides CSV export as a backup.
  }
}
