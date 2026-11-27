import bubbleSort from "../algorithms/sorts/bubbleSort.js";
import quickSort from "../algorithms/sorts/quickSort.js";
import selectionSort from "../algorithms/sorts/selectionSort.js";
import heapSort from "../algorithms/sorts/heapSort.js";
import insertionSort from "../algorithms/sorts/insertionSort.js";
import mergeSort from "../algorithms/sorts/mergeSort.js";

const sortingFunctions = {
  "bubble-sort": {
    name: "Bubble Sort",
    sort: bubbleSort,
  },
  "quick-sort": {
    name: "Quick Sort",
    sort: quickSort,
  },
  "selection-sort": {
    name: "Selection Sort",
    sort: selectionSort,
  },
  "heap-sort": {
    name: "Heap Sort",
    sort: heapSort,
  },
  "insertion-sort": {
    name: "Insertion Sort",
    sort: insertionSort,
  },
  "merge-sort": {
    name: "Merge Sort",
    sort: mergeSort,
  },
};

// Run the more scalable algorithms first when testing all six.
// The results table will still display the original assignment order.
const allAlgorithmOrder = [
  "quick-sort",
  "heap-sort",
  "merge-sort",
  "bubble-sort",
  "selection-sort",
  "insertion-sort",
];

/**
 * Generate a reproducible random permutation of integers.
 * For a given size and seed, every algorithm receives the
 * same original dataset.
 */
function createDataset(size, seed) {
  const array = Array.from(
    { length: size },
    (_, index) => index
  );

  let state = seed >>> 0;

  if (state === 0) {
    state = 1;
  }

  function random() {
    state =
      (Math.imul(state, 1664525) + 1013904223) >>> 0;

    return state / 4294967296;
  }

  // Fisher–Yates shuffle.
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}

/**
 * Because the dataset contains every integer from 0 to n - 1
 * exactly once, a correctly sorted output must equal that range.
 *
 * This checks every element without performing an additional sort.
 */
function validateResult(output, size) {
  if (!Array.isArray(output) || output.length !== size) {
    return false;
  }

  for (let i = 0; i < size; i++) {
    if (output[i] !== i) {
      return false;
    }
  }

  return true;
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 !== 0) {
    return sorted[middle];
  }

  return (sorted[middle - 1] + sorted[middle]) / 2;
}

function runBenchmark({ algorithmSlug, size, trials, seed }) {
  const algorithmSlugs =
    algorithmSlug === "all"
      ? allAlgorithmOrder
      : [algorithmSlug];

  const unknownAlgorithm = algorithmSlugs.find(
    (slug) => !sortingFunctions[slug]
  );

  if (unknownAlgorithm) {
    throw new Error(`Unknown algorithm: ${unknownAlgorithm}`);
  }

  if (![10000, 50000, 100000].includes(size)) {
    throw new Error("Please select a supported dataset size.");
  }

  if (![1, 3, 5].includes(trials)) {
    throw new Error("Please select 1, 3, or 5 trials.");
  }

  const dataset = createDataset(size, seed);

  const totalAlgorithms = algorithmSlugs.length;
  const totalUnits = totalAlgorithms * trials;

  let completedUnits = 0;

  self.postMessage({
    type: "progress",
    completedUnits,
    totalUnits,
    message: "Preparing reproducible input data...",
  });

  for (
    let algorithmIndex = 0;
    algorithmIndex < algorithmSlugs.length;
    algorithmIndex++
  ) {
    const slug = algorithmSlugs[algorithmIndex];
    const algorithm = sortingFunctions[slug];

    /*
     * Small, untimed warm-up to give the JavaScript runtime
     * an opportunity to optimize the implementation.
     *
     * This does not replace or count as a recorded trial.
     */
    const warmupInput = dataset.slice(
      0,
      Math.min(size, 1024)
    );

    algorithm.sort(warmupInput);

    const trialTimesMs = [];

    for (let trial = 1; trial <= trials; trial++) {
      self.postMessage({
        type: "progress",
        completedUnits,
        totalUnits,
        algorithmName: algorithm.name,
        message:
          `Running ${algorithm.name} — trial ${trial} of ${trials}.`,
      });

      // Input copying happens before the timer starts.
      const workingArray = [...dataset];

      const start = performance.now();

      const sortedArray = algorithm.sort(workingArray);

      const elapsed = performance.now() - start;

      /*
       * Correctness validation is outside the timed interval.
       * The supplied implementations return the sorted array.
       */
      if (!validateResult(sortedArray, size)) {
        throw new Error(
          `${algorithm.name} failed correctness validation.`
        );
      }

      trialTimesMs.push(elapsed);
      completedUnits++;

      self.postMessage({
        type: "progress",
        completedUnits,
        totalUnits,
        algorithmName: algorithm.name,
        message:
          `Completed ${algorithm.name} — trial ${trial} of ${trials}.`,
      });
    }

    const orderedTimes = [...trialTimesMs].sort(
      (a, b) => a - b
    );

    const result = {
      algorithmSlug: slug,
      algorithmName: algorithm.name,
      size,
      seed,
      trials,
      trialTimesMs,
      medianMs: median(trialTimesMs),
      meanMs:
        trialTimesMs.reduce((sum, time) => sum + time, 0) /
        trialTimesMs.length,
      minMs: orderedTimes[0],
      maxMs: orderedTimes[orderedTimes.length - 1],
      validated: true,
      datasetDescription: "Seeded random permutation",
      outputPreview: Array.from(
        { length: Math.min(10, size) },
        (_, index) => index
      ),
      outputTail: Array.from(
        { length: Math.min(10, size) },
        (_, index) => size - Math.min(10, size) + index
      ),
    };

    self.postMessage({
      type: "result",
      result,
    });
  }

  self.postMessage({
    type: "complete",
    completedUnits: totalUnits,
    totalUnits,
    message: "The requested experiment has finished.",
  });
}

self.onmessage = (event) => {
  if (event.data?.type !== "run") {
    return;
  }

  try {
    runBenchmark(event.data);
  } catch (error) {
    self.postMessage({
      type: "error",
      message:
        error instanceof Error
          ? error.message
          : "An unexpected error occurred during benchmarking.",
    });
  }
};