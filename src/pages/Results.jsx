import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import PageHeader from "../components/PageHeader";
import SectionLabel from "../components/SectionLabel";
import {
  loadBenchmarkResults,
  saveBenchmarkResults,
} from "../data/benchmarkStorage";

import algorithms from "../data/algorithms";

const INPUT_SIZES = [10000, 50000, 100000];

const QUADRATIC_ALGORITHMS = [
  "bubble-sort",
  "selection-sort",
  "insertion-sort",
];

function formatRuntime(value) {
  if (!Number.isFinite(value)) {
    return "—";
  }

  if (value < 0.001) {
    return `${value.toFixed(6)} ms`;
  }

  if (value < 1) {
    return `${value.toFixed(4)} ms`;
  }

  return `${value.toFixed(3)} ms`;
}

function formatNumber(value) {
  return Number(value).toLocaleString("en-US");
}

function Results() {
  const workerRef = useRef(null);

  const [selectedAlgorithm, setSelectedAlgorithm] =
    useState("all");

  const [inputSize, setInputSize] = useState("10000");

  const [trialCount, setTrialCount] = useState("3");

  const [seed, setSeed] = useState("20261008");

  const [status, setStatus] = useState("idle");

  const [progress, setProgress] = useState({
    completedUnits: 0,
    totalUnits: 1,
    message: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const [results, setResults] = useState(
    () => loadBenchmarkResults()
  );

  const [latestResult, setLatestResult] = useState(null);

  const isRunning = status === "running";

  const selectedSize = Number(inputSize);

  const isExpensiveTest =
    selectedSize >= 50000 &&
    (
      selectedAlgorithm === "all" ||
      QUADRATIC_ALGORITHMS.includes(selectedAlgorithm)
    );

  const currentSizeResults = algorithms
    .map(
      (algorithm) =>
        results[`${algorithm.slug}:${inputSize}`]
    )
    .filter(Boolean)
    .sort((a, b) => a.medianMs - b.medianMs);

  const maximumRuntime = Math.max(
    0,
    ...currentSizeResults.map((result) => result.medianMs)
  );

  const recordedResults = Object.values(results).sort(
    (a, b) =>
      a.size - b.size ||
      algorithms.findIndex(
        (algorithm) => algorithm.slug === a.algorithmSlug
      ) -
        algorithms.findIndex(
          (algorithm) => algorithm.slug === b.algorithmSlug
        )
  );

  const progressPercentage = Math.min(
    100,
    Math.round(
      (progress.completedUnits /
        Math.max(progress.totalUnits, 1)) *
        100
    )
  );

  // Stop the worker if the user leaves the page.
  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  useEffect(() => {
  saveBenchmarkResults(results);
}, [results]);

  function handleRunExperiment() {
    if (workerRef.current || !Number.isFinite(Number(seed))) {
      return;
    }

    setErrorMessage("");
    setLatestResult(null);
    setStatus("running");

    setProgress({
      completedUnits: 0,
      totalUnits:
        (selectedAlgorithm === "all"
          ? algorithms.length
          : 1) * Number(trialCount),
      message: "Preparing experiment...",
    });

    let worker;

    try {
      worker = new Worker(
        new URL("../workers/sorting.worker.js", import.meta.url),
        { type: "module" }
      );
    } catch {
      setStatus("error");
      setErrorMessage(
        "The benchmark worker could not be started."
      );
      return;
    }

    workerRef.current = worker;

    worker.onmessage = (event) => {
      const data = event.data;

      if (data.type === "progress") {
        setProgress(data);
        return;
      }

      if (data.type === "result") {
        const result = data.result;

        const resultKey =
          `${result.algorithmSlug}:${result.size}`;

        setResults((previous) => ({
          ...previous,
          [resultKey]: result,
        }));

        setLatestResult(result);
        return;
      }

      if (data.type === "complete") {
        setProgress(data);
        setStatus("completed");
        setLatestResult((current) => current);

        worker.terminate();

        if (workerRef.current === worker) {
          workerRef.current = null;
        }

        return;
      }

      if (data.type === "error") {
        worker.terminate();

        if (workerRef.current === worker) {
          workerRef.current = null;
        }

        setStatus("error");
        setErrorMessage(data.message);
      }
    };

    worker.onerror = () => {
      worker.terminate();

      if (workerRef.current === worker) {
        workerRef.current = null;
      }

      setStatus("error");
      setErrorMessage(
        "The benchmark stopped unexpectedly. Check the algorithm implementation and try again."
      );
    };

    worker.postMessage({
      type: "run",
      algorithmSlug: selectedAlgorithm,
      size: selectedSize,
      trials: Number(trialCount),
      seed: Number(seed) >>> 0,
    });
  }

  function handleCancelExperiment() {
    workerRef.current?.terminate();
    workerRef.current = null;

    setStatus("cancelled");

    setProgress((previous) => ({
      ...previous,
      message:
        "Experiment stopped. Results from completed algorithms have been retained.",
    }));
  }

  function handleClearResults() {
    if (isRunning) {
      return;
    }

    setResults({});
    setLatestResult(null);
    setErrorMessage("");
    setStatus("idle");

    setProgress({
      completedUnits: 0,
      totalUnits: 1,
      message: "",
    });
  }

  function handleExportCsv() {
    if (recordedResults.length === 0) {
      return;
    }

    const rows = [
      [
        "Algorithm",
        "Input Size",
        "Dataset Seed",
        "Trials",
        "Trial Runtimes (ms)",
        "Median Runtime (ms)",
        "Mean Runtime (ms)",
        "Minimum Runtime (ms)",
        "Maximum Runtime (ms)",
        "Correctness Validated",
      ],
      ...recordedResults.map((result) => [
        result.algorithmName,
        result.size,
        result.seed,
        result.trials,
        result.trialTimesMs.join("; "),
        result.medianMs,
        result.meanMs,
        result.minMs,
        result.maxMs,
        result.validated ? "Yes" : "No",
      ]),
    ];

    const escapeCsvValue = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = rows
      .map((row) => row.map(escapeCsvValue).join(","))
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "sorting-benchmark-results.csv";

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <main className="page results-page">

      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <PageHeader
        number="03"
        label="RUNTIME RESULTS"
        title={
          <>
            Runtime
            <br />
            <span>laboratory.</span>
          </>
        }
        subtitle="Run the sorting algorithms against reproducible datasets, inspect measured execution times, and compare the results across different input sizes."
      />


      {/* =====================================
          BENCHMARK CONTROLS
      ===================================== */}

      <section className="benchmark-controls-section">

        <SectionLabel>
          01 / CONFIGURE EXPERIMENT
        </SectionLabel>

        <div className="benchmark-controls-heading">

          <h2>
            Set the
            <br />
            <span>parameters.</span>
          </h2>

          <p>
            Select an algorithm and dataset size. The benchmark
            generates the input, measures the sorting operation,
            validates the result, and records the runtime.
          </p>

        </div>


        <div className="benchmark-form-grid">

          <div className="benchmark-field">

            <label htmlFor="benchmark-algorithm">
              SORTING ALGORITHM
            </label>

            <select
              id="benchmark-algorithm"
              value={selectedAlgorithm}
              onChange={(event) =>
                setSelectedAlgorithm(event.target.value)
              }
              disabled={isRunning}
            >

              <option value="all">
                All Algorithms
              </option>

              {algorithms.map((algorithm) => (
                <option
                  key={algorithm.slug}
                  value={algorithm.slug}
                >
                  {algorithm.name}
                </option>
              ))}

            </select>

            <p className="benchmark-field-help">
  Test one sorting algorithm or compare all six at
  the selected dataset size.
</p>

          </div>


          <div className="benchmark-field">

            <label htmlFor="benchmark-size">
              INPUT SIZE
            </label>

            <select
              id="benchmark-size"
              value={inputSize}
              onChange={(event) =>
                setInputSize(event.target.value)
              }
              disabled={isRunning}
            >

              {INPUT_SIZES.map((size) => (
                <option key={size} value={size}>
                  {formatNumber(size)} elements
                </option>
              ))}

            </select>

            <p className="benchmark-field-help">
  The total number of elements that each selected
  algorithm will sort in every trial.
</p>

          </div>


          <div className="benchmark-field">

            <label htmlFor="benchmark-trials">
              NUMBER OF TRIALS
            </label>

            <select
              id="benchmark-trials"
              value={trialCount}
              onChange={(event) =>
                setTrialCount(event.target.value)
              }
              disabled={isRunning}
            >


              <option value="1">1 trial</option>
              <option value="3">3 trials · Recommended</option>
              <option value="5">5 trials</option>

            </select>

            <p className="benchmark-field-help">
            How many separate times each selected algorithm will
            run. Three trials produce three measurements, which
            are summarized using the median runtime.
            </p>

          </div>


<div className="benchmark-field">

  <label htmlFor="benchmark-seed">
    RANDOM SEED
  </label>

  <input
    id="benchmark-seed"
    type="number"
    min="1"
    max="4294967295"
    step="1"
    value={seed}
    onChange={(event) => setSeed(event.target.value)}
    disabled={isRunning}
  />

  <p className="benchmark-field-help">
    Controls the shuffled order of the numbers. Keeping
    the same seed and dataset size lets you recreate
    the same input for another experiment.
  </p>

</div>

        </div>


        <div className="benchmark-dataset-note">
          <span className="benchmark-note-icon">i</span>

          <p>
            The same reproducible random permutation is used for
            every algorithm tested at a given input size and seed.
            Each measured trial receives a fresh copy of that input.
          </p>
        </div>

        <details className="benchmark-help-details">

  <summary>
    Understanding your experiment
    <span>+</span>
  </summary>

  <div className="benchmark-help-content">

    <article>
      <span>01 / TRIALS</span>
      <h3>Repeated measurements</h3>
      <p>
        Each trial runs the selected algorithm once on a
        fresh copy of the same dataset. Increasing the
        number of trials gives you more measurements
        to compare.
      </p>
    </article>

    <article>
      <span>02 / RANDOM SEED</span>
      <h3>Repeatable input data</h3>
      <p>
        The seed controls the shuffled order of the
        numbers. Keeping the size and seed unchanged
        reproduces the same input arrangement.
      </p>
    </article>

    <article>
      <span>03 / RUNTIME</span>
      <h3>Time spent sorting</h3>
      <p>
        The reported runtime measures the sorting
        function only. Preparing the input and checking
        the result happen outside the timed interval.
      </p>
    </article>

    <article>
      <span>04 / MEDIAN</span>
      <h3>A representative result</h3>
      <p>
        Trial times are ordered from smallest to largest.
        The median is the middle value, or the mean of
        the two middle values when there is an even
        number of trials.
      </p>
    </article>

  </div>

</details>


        {isExpensiveTest && (
          <div
            className="benchmark-warning"
            role="status"
          >
            <span>!</span>

            <p>
              <strong>Long-running experiment.</strong>{" "}
              This selection includes quadratic-time algorithms
              at {formatNumber(selectedSize)} elements. The test
              can take a considerable amount of time, particularly
              with multiple trials. Consider starting with one
              trial or a smaller dataset. You can stop the
              experiment at any time.
            </p>
          </div>
        )}


        <div className="benchmark-actions">

          <button
            type="button"
            className="benchmark-run-button"
            onClick={handleRunExperiment}
            disabled={
              isRunning ||
              !Number.isInteger(Number(seed)) ||
              Number(seed) < 1 ||
              Number(seed) > 4294967295
            }
          >
            {isRunning ? "Experiment running..." : "Run Experiment"}

            <span>→</span>
          </button>


          {isRunning && (
            <button
              type="button"
              className="benchmark-cancel-button"
              onClick={handleCancelExperiment}
            >
              Stop Experiment
              <span>×</span>
            </button>
          )}


          <button
            type="button"
            className="benchmark-clear-button"
            onClick={handleClearResults}
            disabled={isRunning || recordedResults.length === 0}
          >
            Clear Results
          </button>

        </div>


        {/* =====================================
            PROGRESS AND STATUS
        ===================================== */}

        {(isRunning || status !== "idle") && (
          <div className="benchmark-status-panel">

            <div className="benchmark-status-header">

              <span
                className={`benchmark-status-dot ${
                  isRunning ? "running" : status
                }`}
              />

              <span>
                {status === "running"
                  ? "EXPERIMENT IN PROGRESS"
                  : status === "completed"
                    ? "EXPERIMENT COMPLETED"
                    : status === "cancelled"
                      ? "EXPERIMENT STOPPED"
                      : status === "error"
                        ? "EXPERIMENT ERROR"
                        : "READY"}
              </span>

              <strong>
                {progressPercentage}%
              </strong>

            </div>


            <div
              className="benchmark-progress-track"
              role="progressbar"
              aria-valuenow={progressPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
            >

              <div
                className="benchmark-progress-fill"
                style={{
                  width: `${progressPercentage}%`,
                }}
              />

            </div>


            <p aria-live="polite">
              {progress.message}
            </p>


            {status === "error" && (
              <p className="benchmark-error-message">
                {errorMessage}
              </p>
            )}

          </div>
        )}

      </section>


      {/* =====================================
          LATEST MEASUREMENT
      ===================================== */}

      <section className="benchmark-latest-section">

        <SectionLabel>
          02 / MEASUREMENTS
        </SectionLabel>

        <div className="benchmark-latest-heading">

          <h2>
            The measured
            <br />
            <span>performance.</span>
          </h2>

          <p>
            Every completed algorithm and dataset combination
            is stored in the results matrix below. Previous
            measurements remain available until you clear them
            or refresh the page.
          </p>

        </div>


        {latestResult ? (
          <article className="benchmark-latest-card">

            <div className="benchmark-latest-card-header">

              <div>
                <span className="benchmark-summary-label">
                  MOST RECENT COMPLETED TEST
                </span>

                <h3>
                  {latestResult.algorithmName}
                </h3>
              </div>

              <span className="benchmark-validated-badge">
                ✓ VALIDATED
              </span>

            </div>


            <div className="benchmark-summary-grid">

              <div>
                <span>INPUT SIZE</span>

                <strong>
                  {formatNumber(latestResult.size)}
                </strong>
              </div>

              <div>
                <span>MEDIAN RUNTIME</span>

                <strong>
                  {formatRuntime(latestResult.medianMs)}
                </strong>
              </div>

              <div>
                <span>AVERAGE RUNTIME</span>

                <strong>
                  {formatRuntime(latestResult.meanMs)}
                </strong>
              </div>

              <div>
                <span>TRIALS</span>

                <strong>
                  {latestResult.trials}
                </strong>
              </div>

            </div>


            <div className="benchmark-trial-details">

              <span>
                INDIVIDUAL TRIALS · MILLISECONDS
              </span>

              <div>
                {latestResult.trialTimesMs.map(
                  (time, index) => (
                    <span key={index}>
                      Trial {index + 1}: {formatRuntime(time)}
                    </span>
                  )
                )}
              </div>

            </div>


            <div className="benchmark-output-preview">

              <span>
                SORTED OUTPUT PREVIEW
              </span>

              <code>
                [{latestResult.outputPreview.join(", ")}, …,{" "}
                {latestResult.outputTail.join(", ")}]
              </code>

              <p>
                All {formatNumber(latestResult.size)} elements
                passed the sorted-order validation.
              </p>

            </div>

          </article>
        ) : (
          <div className="benchmark-empty-state">

            <span className="benchmark-empty-icon">
              ↗
            </span>

            <h3>
              No measurements yet.
            </h3>

            <p>
              Configure your experiment above and select
              Run Experiment to generate actual runtime data.
            </p>

          </div>
        )}

      </section>


      {/* =====================================
          RUNTIME CHART
      ===================================== */}

      <section className="benchmark-chart-section">

        <SectionLabel>
          03 / RUNTIME COMPARISON
        </SectionLabel>


        <div className="benchmark-chart-heading">

          <div>

            <h2>
              Runtime by
              <br />
              <span>algorithm.</span>
            </h2>

            <p>
              Showing measured median runtimes for{" "}
              {formatNumber(selectedSize)} elements.
            </p>

          </div>

          <span className="benchmark-chart-scale">
            LINEAR SCALE / MILLISECONDS
          </span>

        </div>


        {currentSizeResults.length > 0 ? (
          <div className="benchmark-bar-chart">

            {currentSizeResults.map((result) => {

              const width =
                maximumRuntime > 0
                  ? Math.max(
                      1,
                      (result.medianMs / maximumRuntime) * 100
                    )
                  : 1;

              return (
                <div
                  className="benchmark-bar-row"
                  key={result.algorithmSlug}
                >

                  <div className="benchmark-bar-label">

                    <span>
                      {result.algorithmName}
                    </span>

                    <strong>
                      {formatRuntime(result.medianMs)}
                    </strong>

                  </div>

                  <div className="benchmark-bar-track">

                    <div
                      className="benchmark-bar-fill"
                      style={{
                        width: `${width}%`,
                      }}
                    />

                  </div>

                </div>
              );
            })}

          </div>
        ) : (
          <div className="benchmark-chart-empty">

            <span>
              NO DATA FOR THIS INPUT SIZE
            </span>

            <p>
              Run an experiment to populate the graph. Existing
              results for other input sizes will remain in the
              table below.
            </p>

          </div>
        )}

      </section>


      {/* =====================================
          RESULTS MATRIX
      ===================================== */}

      <section className="benchmark-table-section">

        <div className="benchmark-table-heading">

          <div>

            <SectionLabel>
              04 / EXPERIMENTAL DATA
            </SectionLabel>

            <h2>
              Runtime results.
            </h2>

            <p>
              Each cell is populated when that algorithm and
              input size have completed a valid experiment.
            </p>

          </div>


          <button
            type="button"
            className="benchmark-export-button"
            onClick={handleExportCsv}
            disabled={recordedResults.length === 0}
          >
            Export CSV
            <span>↓</span>
          </button>

        </div>


        <div className="benchmark-table-wrapper">

          <table className="benchmark-results-table">

            <thead>

              <tr>
                <th scope="col">
                  Algorithm
                </th>

                {INPUT_SIZES.map((size) => (
                  <th scope="col" key={size}>
                    {formatNumber(size)}
                  </th>
                ))}

              </tr>

            </thead>


            <tbody>

              {algorithms.map((algorithm) => (
                <tr key={algorithm.slug}>

                  <th scope="row">
                    <Link
                      to={`/algorithms/${algorithm.slug}`}
                    >
                      {algorithm.name}
                    </Link>
                  </th>

                  {INPUT_SIZES.map((size) => {

                    const result =
                      results[
                        `${algorithm.slug}:${size}`
                      ];

                    return (
                      <td key={size}>

                        {result ? (
                          <span
                            className="benchmark-table-value"
                            title={
                              `Median: ${formatRuntime(result.medianMs)}; ` +
                              `${result.trials} trial(s); seed ${result.seed}`
                            }
                          >
                            {formatRuntime(result.medianMs)}
                          </span>
                        ) : (
                          <span className="benchmark-no-value">
                            —
                          </span>
                        )}

                      </td>
                    );
                  })}

                </tr>
              ))}

            </tbody>

          </table>

        </div>


        <div className="benchmark-table-footnote">

          <p>
            Empty cells indicate tests that have not yet been
            completed. Measurements are held in page memory;
            export your CSV before refreshing or leaving this
            page.
          </p>

          <p>
            Runtime is measured on the device executing the
            experiment. Results may differ across computers,
            browsers, and runtime environments.
          </p>

        </div>

      </section>


      {/* =====================================
          NEXT
      ===================================== */}

      <section className="page-next">

        <span>
          NEXT / 05
        </span>

        <Link to="/analysis">
          Comparative Analysis
          <span>↗</span>
        </Link>

      </section>

    </main>
  );
}

export default Results;