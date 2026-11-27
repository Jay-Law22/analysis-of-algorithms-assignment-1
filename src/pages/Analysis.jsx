import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import PageHeader from "../components/PageHeader";
import SectionLabel from "../components/SectionLabel";
import RuntimeGrowthChart from "../components/RuntimeGrowthChart";

import algorithms from "../data/algorithms";

import {
  loadBenchmarkResults,
  BENCHMARK_RESULTS_UPDATED_EVENT,
} from "../data/benchmarkStorage";

const INPUT_SIZES = [10000, 50000, 100000];

function formatNumber(value) {
  return Number(value).toLocaleString("en-US");
}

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

function formatRatio(value) {
  if (!Number.isFinite(value) || value <= 0) {
    return "—";
  }

  return `${value.toFixed(1)}×`;
}

function isValidResult(result) {
  return (
    result &&
    typeof result.algorithmSlug === "string" &&
    INPUT_SIZES.includes(Number(result.size)) &&
    Number.isFinite(result.medianMs) &&
    result.medianMs >= 0 &&
    result.validated === true
  );
}

function Analysis() {
  const [storedResults, setStoredResults] = useState(
    () => loadBenchmarkResults()
  );

  const [selectedSize, setSelectedSize] = useState("10000");

  // Refresh if storage changes in another tab, or when this tab regains focus.
  useEffect(() => {
    const refreshResults = () => {
      setStoredResults(loadBenchmarkResults());
    };

    window.addEventListener("storage", refreshResults);
    window.addEventListener("focus", refreshResults);
    window.addEventListener(BENCHMARK_RESULTS_UPDATED_EVENT, refreshResults);

    return () => {
      window.removeEventListener("storage", refreshResults);
      window.removeEventListener("focus", refreshResults);
      window.removeEventListener(BENCHMARK_RESULTS_UPDATED_EVENT, refreshResults);
    };
  }, []);

  const recordedResults = useMemo(
    () =>
      Object.values(storedResults).filter(isValidResult),
    [storedResults]
  );

  const selectedSizeResults = useMemo(
    () =>
      algorithms
        .map(
          (algorithm) =>
            storedResults[
              `${algorithm.slug}:${selectedSize}`
            ]
        )
        .filter(isValidResult)
        .sort((a, b) => a.medianMs - b.medianMs),
    [storedResults, selectedSize]
  );

  const fastest = selectedSizeResults[0] ?? null;

  const slowest =
    selectedSizeResults[
      selectedSizeResults.length - 1
    ] ?? null;

  const maximumRuntime = Math.max(
    0,
    ...selectedSizeResults.map((result) => result.medianMs)
  );

  const coveredSizes = INPUT_SIZES.filter((size) =>
    recordedResults.some(
      (result) => Number(result.size) === size
    )
  );

  const coveredAlgorithms = new Set(
    recordedResults.map((result) => result.algorithmSlug)
  );

  const completeMatrix = recordedResults.length === 18;

  const growthRows = algorithms.map((algorithm) => {
    const small =
      storedResults[`${algorithm.slug}:10000`];

    const medium =
      storedResults[`${algorithm.slug}:50000`];

    const large =
      storedResults[`${algorithm.slug}:100000`];

    const smallValid = isValidResult(small);
    const mediumValid = isValidResult(medium);
    const largeValid = isValidResult(large);

    const growthRatio =
      smallValid &&
      largeValid &&
      small.medianMs > 0
        ? large.medianMs / small.medianMs
        : null;

    const sameSettings =
      smallValid &&
      largeValid &&
      small.seed === large.seed &&
      small.trials === large.trials;

    return {
      algorithm,
      small: smallValid ? small : null,
      medium: mediumValid ? medium : null,
      large: largeValid ? large : null,
      growthRatio,
      sameSettings,
    };
  });

  return (
    <main className="page comparative-analysis-page">

      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <PageHeader
        number="04"
        label="COMPARATIVE ANALYSIS"
        title={
          <>
            Theory
            <br />
            <span>vs. evidence.</span>
          </>
        }
        subtitle="Evaluate the six sorting algorithms by comparing their theoretical complexity with the execution times measured in the Runtime Laboratory. Empirical conclusions appear only when corresponding benchmark data is available."
      />


      {/* =====================================
          OVERVIEW METRICS
      ===================================== */}

      <section className="analysis-overview-section">

        <SectionLabel>
          01 / EXPERIMENT AT A GLANCE
        </SectionLabel>

        <div className="analysis-heading-grid">

          <h2>
            What have
            <br />
            <span>we measured?</span>
          </h2>

          <p>
            This summary updates as benchmark results are
            recorded. It distinguishes the coverage of the
            experiment from the findings supported by the data.
          </p>

        </div>


        <div className="analysis-summary-grid">

          <article className="analysis-summary-card">

            <span>ALGORITHMS TESTED</span>

            <strong>
              {coveredAlgorithms.size}
              <small> / 6</small>
            </strong>

            <p>
              Algorithms with at least one valid recorded result.
            </p>

          </article>


          <article className="analysis-summary-card">

            <span>INPUT SIZES COVERED</span>

            <strong>
              {coveredSizes.length}
              <small> / 3</small>
            </strong>

            <p>
              Required dataset sizes with recorded measurements.
            </p>

          </article>


          <article className="analysis-summary-card">

            <span>RECORDED COMBINATIONS</span>

            <strong>
              {recordedResults.length}
              <small> / 18</small>
            </strong>

            <p>
              Completed algorithm and dataset-size combinations.
            </p>

          </article>


          <article className="analysis-summary-card">

            <span>RESULTS MATRIX</span>

            <strong className="analysis-matrix-status">
              {completeMatrix ? "Complete" : "In progress"}
            </strong>

            <p>
              {completeMatrix
                ? "All 18 combinations have recorded results."
                : "Some combinations still need to be tested."}
            </p>

          </article>

        </div>

      </section>


      {/* =====================================
          EMPIRICAL PERFORMANCE
      ===================================== */}

      <section className="analysis-empirical-section">

        <SectionLabel>
          02 / EMPIRICAL PERFORMANCE
        </SectionLabel>


        <div className="analysis-heading-grid">

          <h2>
            What did
            <br />
            <span>the tests show?</span>
          </h2>

          <p>
            Select a dataset size to compare measured median
            runtimes. Rankings are based on the results recorded
            on your device, not on theoretical complexity alone.
          </p>

        </div>


        <div className="analysis-size-selector">

          <label htmlFor="analysis-input-size">
            COMPARE INPUT SIZE
          </label>

          <select
            id="analysis-input-size"
            value={selectedSize}
            onChange={(event) =>
              setSelectedSize(event.target.value)
            }
          >

            {INPUT_SIZES.map((size) => (
              <option
                key={size}
                value={size}
              >
                {formatNumber(size)} elements
              </option>
            ))}

          </select>

        </div>


        {selectedSizeResults.length > 0 ? (
          <>

            {/* Measured winners */}

            <div className="analysis-winner-grid">

              <article className="analysis-winner-card">

                <span>
                  LOWEST MEASURED MEDIAN
                </span>

                <h3>
                  {fastest.algorithmName}
                </h3>

                <strong>
                  {formatRuntime(fastest.medianMs)}
                </strong>

                <p>
                  Fastest among the algorithms with recorded
                  results for {formatNumber(Number(selectedSize))}{" "}
                  elements in this experiment.
                </p>

              </article>


              <article className="analysis-winner-card">

                <span>
                  HIGHEST MEASURED MEDIAN
                </span>

                <h3>
                  {slowest.algorithmName}
                </h3>

                <strong>
                  {formatRuntime(slowest.medianMs)}
                </strong>

                <p>
                  Slowest among the algorithms with recorded
                  results for {formatNumber(Number(selectedSize))}{" "}
                  elements in this experiment.
                </p>

              </article>


              <article className="analysis-winner-card">

                <span>
                  MEASUREMENTS AVAILABLE
                </span>

                <h3>
                  {selectedSizeResults.length} of 6
                </h3>

                <strong>
                  {selectedSizeResults.length === 6
                    ? "Full comparison"
                    : "Partial comparison"}
                </strong>

                <p>
                  {selectedSizeResults.length === 6
                    ? "Every algorithm has a result for this input size."
                    : "Run the remaining algorithms for a complete comparison."}
                </p>

              </article>

            </div>


            {/* Measured runtime bars */}

            <div className="analysis-runtime-chart">

              <div className="analysis-runtime-chart-header">

                <div>
                  <span>
                    MEDIAN EXECUTION TIME
                  </span>

                  <h3>
                    Runtime by algorithm
                  </h3>
                </div>

                <span className="analysis-chart-unit">
                  MILLISECONDS
                </span>

              </div>


              <div className="analysis-runtime-bars">

                {selectedSizeResults.map(
                  (result, index) => {

                    const barWidth =
                      maximumRuntime > 0
                        ? Math.max(
                            1,
                            (result.medianMs / maximumRuntime) * 100
                          )
                        : 1;

                    return (
                      <div
                        className="analysis-runtime-row"
                        key={result.algorithmSlug}
                      >

                        <div className="analysis-runtime-row-label">

                          <span className="analysis-rank">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <Link
                            to={`/algorithms/${result.algorithmSlug}`}
                          >
                            {result.algorithmName}
                          </Link>

                          <strong>
                            {formatRuntime(result.medianMs)}
                          </strong>

                        </div>


                        <div className="analysis-runtime-track">

                          <div
                            className={`analysis-runtime-fill ${
                              index === 0 ? "fastest" : ""
                            }`}
                            style={{
                              width: `${barWidth}%`,
                            }}
                          />

                        </div>

                      </div>
                    );
                  }
                )}

              </div>


              <p className="analysis-chart-note">
                Shorter bars indicate lower measured median
                runtimes. This graph uses a linear scale for the
                selected input size; it does not compare the
                theoretical complexity of the algorithms.
              </p>

            </div>

          </>
        ) : (
          <div className="analysis-empty-state">

            <span className="analysis-empty-symbol">
              ↗
            </span>

            <h3>
              No measurements for this dataset yet.
            </h3>

            <p>
              Run one or more algorithms at{" "}
              {formatNumber(Number(selectedSize))} elements in the
              Runtime Laboratory. Their measured runtimes will
              appear here automatically.
            </p>

            <Link
              to="/results"
              className="primary-button"
            >
              Open Runtime Laboratory
              <span>→</span>
            </Link>

          </div>
        )}

        <RuntimeGrowthChart
          algorithms={algorithms}
          storedResults={storedResults}
        />

      </section>


      {/* =====================================
          SCALING ANALYSIS
      ===================================== */}

      <section className="analysis-growth-section">

        <SectionLabel>
          03 / OBSERVED RUNTIME GROWTH
        </SectionLabel>


        <div className="analysis-heading-grid">

          <h2>
            How does
            <br />
            <span>runtime grow?</span>
          </h2>

          <p>
            Compare each algorithm's measured median at 10,000
            elements with its median at 100,000 elements.
            This indicates observed growth across the tested
            input sizes.
          </p>

        </div>


        <div className="analysis-growth-callout">

          <span>HOW TO READ THIS SECTION</span>

          <p>
            A growth factor of 10× means the measured runtime
            at 100,000 elements was ten times the measured
            runtime at 10,000 elements. It does not mean the
            algorithm is universally ten times slower.
          </p>

        </div>


        <div className="analysis-growth-table-wrapper">

          <table className="analysis-growth-table">

            <thead>

              <tr>
                <th>Algorithm</th>
                <th>10,000 elements</th>
                <th>50,000 elements</th>
                <th>100,000 elements</th>
                <th>Observed growth</th>
              </tr>

            </thead>


            <tbody>

              {growthRows.map((row) => (
                <tr key={row.algorithm.slug}>

                  <th scope="row">
                    <Link
                      to={`/algorithms/${row.algorithm.slug}`}
                    >
                      {row.algorithm.name}
                    </Link>
                  </th>

                  <td>
                    {row.small
                      ? formatRuntime(row.small.medianMs)
                      : "—"}
                  </td>

                  <td>
                    {row.medium
                      ? formatRuntime(row.medium.medianMs)
                      : "—"}
                  </td>

                  <td>
                    {row.large
                      ? formatRuntime(row.large.medianMs)
                      : "—"}
                  </td>

                  <td>
                    {row.growthRatio !== null ? (
                      <div className="analysis-growth-value">

                        <strong>
                          {formatRatio(row.growthRatio)}
                        </strong>

                        <span>
                          {row.sameSettings
                            ? "Same seed and trials"
                            : "Check test settings"}
                        </span>

                      </div>
                    ) : (
                      <span className="analysis-missing-data">
                        Awaiting both endpoints
                      </span>
                    )}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>


        <p className="analysis-growth-footnote">
          Growth factors are calculated from recorded medians.
          For the clearest comparison, keep the seed and trial
          count consistent between the 10,000- and 100,000-element
          tests. Different input sizes are still different datasets.
        </p>

      </section>


      {/* =====================================
          THEORETICAL COMPLEXITY
      ===================================== */}

      <section className="analysis-theory-section">

        <SectionLabel>
          04 / THEORETICAL COMPLEXITY
        </SectionLabel>


        <div className="analysis-heading-grid">

          <h2>
            The expected
            <br />
            <span>behaviour.</span>
          </h2>

          <p>
            Big O describes how an algorithm's resource
            requirements grow with input size. These are
            theoretical properties of the implementations,
            not measured runtime results.
          </p>

        </div>


        <div className="analysis-theory-table-wrapper">

          <table className="analysis-theory-table">

            <thead>

              <tr>
                <th>Algorithm</th>
                <th>Best case</th>
                <th>Average case</th>
                <th>Worst case</th>
                <th>Auxiliary space</th>
                <th>Stable</th>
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

                  <td>{algorithm.bestCase}</td>
                  <td>{algorithm.averageCase}</td>
                  <td>{algorithm.worstCase}</td>
                  <td>{algorithm.spaceComplexity}</td>
                  <td>{algorithm.stable}</td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>


        <div className="analysis-theory-groups">

          <article className="analysis-theory-card">

            <span>QUADRATIC TIME</span>

            <h3>
              O(n²)
            </h3>

            <p>
              Bubble Sort, Selection Sort, and Insertion Sort
              have quadratic average and/or worst-case time
              complexity in these implementations. Their
              measured times can rise sharply as input size
              increases.
            </p>

            <div className="analysis-theory-algorithms">
              <span>Bubble Sort</span>
              <span>Selection Sort</span>
              <span>Insertion Sort</span>
            </div>

          </article>


          <article className="analysis-theory-card">

            <span>LOG-LINEAR AVERAGE TIME</span>

            <h3>
              O(n log n)
            </h3>

            <p>
              Heap Sort and Merge Sort maintain O(n log n)
              time complexity in their best, average, and
              worst cases. Quick Sort has O(n log n) average
              performance but O(n²) worst-case performance.
            </p>

            <div className="analysis-theory-algorithms">
              <span>Quick Sort</span>
              <span>Heap Sort</span>
              <span>Merge Sort</span>
            </div>

          </article>

        </div>

      </section>


      {/* =====================================
          INTERPRETATION
      ===================================== */}

      <section className="analysis-interpretation-section">

        <SectionLabel>
          05 / INTERPRETING THE EVIDENCE
        </SectionLabel>


        <div className="analysis-heading-grid">

          <h2>
            What can
            <br />
            <span>we conclude?</span>
          </h2>

          <p>
            The final comparison should connect the observed
            runtimes to the algorithms' theoretical properties
            and clearly state the limits of the experiment.
          </p>

        </div>


        <div className="analysis-interpretation-grid">

          <article>

            <span>01 / MEASURED PERFORMANCE</span>

            <h3>
              Identify the fastest and slowest results
            </h3>

            <p>
              Use the runtime chart for each input size to
              identify which algorithms completed fastest
              and slowest under the tested conditions.
            </p>

          </article>


          <article>

            <span>02 / SCALABILITY</span>

            <h3>
              Examine how runtimes increase
            </h3>

            <p>
              Compare measurements from 10,000 to 100,000
              elements. Relate the observed growth to the
              relevant complexity bound while accounting
              for implementation choices and measurement noise.
            </p>

          </article>


          <article>

            <span>03 / EXPERIMENTAL LIMITATIONS</span>

            <h3>
              Do not generalize beyond the test conditions
            </h3>

            <p>
              Measured performance depends on the computer,
              JavaScript runtime, data, and implementation.
              Big O alone does not establish exact execution
              time or a universal winner.
            </p>

          </article>

        </div>


        <div className="analysis-conclusion-panel">

          <span>
            FINAL CONCLUSION
          </span>

          {recordedResults.length === 0 ? (
            <>
              <h3>
                Your conclusions will be based on evidence.
              </h3>

              <p>
                No valid benchmark results are currently saved.
                Run experiments first, then use the measured
                runtimes and observed growth to complete the
                comparative evaluation.
              </p>
            </>
          ) : (
            <>
              <h3>
                {completeMatrix
                  ? "The required runtime matrix is complete."
                  : "The empirical comparison is underway."}
              </h3>

              <p>
                Currently, {recordedResults.length} of the
                18 algorithm-and-input-size combinations have
                recorded measurements. Use the results above to
                describe the strongest and weakest performers,
                discuss runtime growth, and relate the findings
                to the theoretical complexity table.
              </p>
            </>
          )}

          <Link
            to="/results"
            className="analysis-conclusion-link"
          >
            Return to Runtime Laboratory
            <span>↗</span>
          </Link>

        </div>

      </section>


      {/* =====================================
          NEXT / RETURN TO RESULTS
      ===================================== */}

      <section className="page-next analysis-page-next">

        <span>
          REVIEW / EXPERIMENTAL RESULTS
        </span>

        <Link to="/results">
          Return to Runtime Laboratory
          <span>↗</span>
        </Link>

      </section>

    </main>
  );
}

export default Analysis;
