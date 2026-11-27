import { useMemo, useState } from "react";
import "./RuntimeGrowthChart.css";

const INPUT_SIZES = [10000, 50000, 100000];
const EXPECTED_COMBINATIONS = 18;

// Keep each algorithm's colour consistent throughout the chart and legend.
const SERIES_COLORS = [
  "#2563eb",
  "#0f9f6e",
  "#d97706",
  "#7c3aed",
  "#dc2626",
  "#64748b",
];

const CHART_WIDTH = 960;
const CHART_HEIGHT = 430;
const MARGIN = { top: 28, right: 30, bottom: 78, left: 96 };
const PLOT_WIDTH = CHART_WIDTH - MARGIN.left - MARGIN.right;
const PLOT_HEIGHT = CHART_HEIGHT - MARGIN.top - MARGIN.bottom;
const PLOT_BOTTOM = MARGIN.top + PLOT_HEIGHT;

function formatNumber(value) {
  return Number(value).toLocaleString("en-US");
}

function formatRuntime(value) {
  if (!Number.isFinite(value)) return "—";
  if (value < 0.001) return `${value.toFixed(6)} ms`;
  if (value < 1) return `${value.toFixed(4)} ms`;
  return `${value.toFixed(3)} ms`;
}

function formatAxisValue(value) {
  if (!Number.isFinite(value) || value === 0) return "0";
  if (Math.abs(value) < 0.001) return value.toExponential(1);
  if (Math.abs(value) < 1) return String(Number(value.toPrecision(2)));
  return Number(value.toPrecision(3)).toLocaleString("en-US");
}

function isValidResult(result) {
  return Boolean(
    result &&
      typeof result.algorithmSlug === "string" &&
      INPUT_SIZES.includes(Number(result.size)) &&
      Number.isFinite(result.medianMs) &&
      result.medianMs >= 0 &&
      result.validated === true
  );
}

export default function RuntimeGrowthChart({ algorithms, storedResults }) {
  const [scale, setScale] = useState("linear");

  const seriesData = useMemo(
    () =>
      algorithms.map((algorithm, algorithmIndex) => ({
        algorithm,
        color: SERIES_COLORS[algorithmIndex % SERIES_COLORS.length],
        points: INPUT_SIZES.map((size) => {
          const result = storedResults[`${algorithm.slug}:${size}`];
          if (!isValidResult(result)) return null;

          return {
            size,
            runtime: result.medianMs,
            result,
          };
        }),
      })),
    [algorithms, storedResults]
  );

  const validMeasurements = seriesData.flatMap((series) =>
    series.points.filter(Boolean)
  );

  const drawableValues = validMeasurements
    .map((point) => point.runtime)
    .filter((runtime) => scale === "linear" || runtime > 0);

  const maximumRuntime = Math.max(0, ...drawableValues);
  const linearAxisMaximum = maximumRuntime > 0 ? maximumRuntime * 1.08 : 1;

  let logMinimum = 0;
  let logMaximum = 1;

  if (scale === "log" && drawableValues.length > 0) {
    const rawMinimum = Math.log10(Math.min(...drawableValues));
    const rawMaximum = Math.log10(Math.max(...drawableValues));
    const spread = rawMaximum - rawMinimum;
    const padding = spread === 0 ? 0.5 : spread * 0.06;

    logMinimum = rawMinimum - padding;
    logMaximum = rawMaximum + padding;
  }

  const xPositions = INPUT_SIZES.map(
    (_, index) => MARGIN.left + (PLOT_WIDTH * index) / (INPUT_SIZES.length - 1)
  );

  function yPosition(runtime) {
    if (scale === "log") {
      if (runtime <= 0) return null;
      const fraction =
        (Math.log10(runtime) - logMinimum) / (logMaximum - logMinimum);
      return PLOT_BOTTOM - fraction * PLOT_HEIGHT;
    }

    return PLOT_BOTTOM - (runtime / linearAxisMaximum) * PLOT_HEIGHT;
  }

  const yTicks = Array.from({ length: 5 }, (_, index) => {
    const fraction = index / 4;
    const value =
      scale === "linear"
        ? linearAxisMaximum * fraction
        : Math.pow(10, logMinimum + fraction * (logMaximum - logMinimum));

    return {
      value,
      y: PLOT_BOTTOM - fraction * PLOT_HEIGHT,
      label: formatAxisValue(value),
    };
  });

  const plottedSeries = seriesData.map((series) => ({
    ...series,
    points: series.points.map((point, index) => {
      if (!point || (scale === "log" && point.runtime <= 0)) return null;

      return {
        ...point,
        x: xPositions[index],
        y: yPosition(point.runtime),
      };
    }),
  }));

  const measurementsHiddenByLogScale =
    scale === "log"
      ? validMeasurements.filter((point) => point.runtime <= 0).length
      : 0;

  const hasMeasurements = validMeasurements.length > 0;
  const hasDrawableMeasurements = drawableValues.length > 0;

  return (
    <section className="runtime-growth-chart-card" aria-labelledby="runtime-growth-chart-title">
      <div className="runtime-growth-chart-header">
        <div>
          <span className="runtime-growth-eyebrow">
            RUNTIME ACROSS DATASET SIZES
          </span>
          <h3 id="runtime-growth-chart-title">
            Runtime vs. input size
          </h3>
          <p className="runtime-growth-description">
            Compare each algorithm's validated median execution time at
            10,000, 50,000 and 100,000 elements.
          </p>
        </div>

        <div className="runtime-growth-controls">
          <span className="runtime-growth-control-label">Y-AXIS SCALE</span>
          <div className="runtime-growth-scale-toggle" role="group" aria-label="Runtime chart scale">
            <button
              type="button"
              className={scale === "linear" ? "is-active" : ""}
              aria-pressed={scale === "linear"}
              onClick={() => setScale("linear")}
            >
              Linear
            </button>
            <button
              type="button"
              className={scale === "log" ? "is-active" : ""}
              aria-pressed={scale === "log"}
              onClick={() => setScale("log")}
            >
              Logarithmic
            </button>
          </div>
        </div>
      </div>

      <div className="runtime-growth-data-status">
        <span>
          <strong>{validMeasurements.length}</strong> / {EXPECTED_COMBINATIONS} valid measurements
        </span>
        <span>
          {validMeasurements.length === EXPECTED_COMBINATIONS
            ? "Full dataset"
            : "Partial dataset"}
        </span>
      </div>

      {!hasMeasurements ? (
        <div className="runtime-growth-empty-state">
          <h4>No validated measurements yet.</h4>
          <p>
            Run the algorithms in the Runtime Laboratory. This chart will use
            the saved, validated median runtimes and leave untested dataset sizes blank.
          </p>
        </div>
      ) : !hasDrawableMeasurements ? (
        <div className="runtime-growth-empty-state">
          <h4>No positive runtimes to display on a logarithmic axis.</h4>
          <p>
            Switch to the linear scale to view the saved measurements. A logarithmic
            axis cannot display zero or negative values.
          </p>
        </div>
      ) : (
        <>
          <div className="runtime-growth-chart-scroll">
            <svg
              className="runtime-growth-svg"
              viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
              role="img"
              aria-label={`Line chart showing validated median runtime by input size on a ${scale} scale`}
            >
              {/* Horizontal grid lines and Y-axis tick labels */}
              {yTicks.map((tick, index) => (
                <g key={`y-tick-${index}`}>
                  <line
                    className="runtime-growth-grid-line"
                    x1={MARGIN.left}
                    x2={CHART_WIDTH - MARGIN.right}
                    y1={tick.y}
                    y2={tick.y}
                  />
                  <text
                    className="runtime-growth-axis-tick"
                    x={MARGIN.left - 12}
                    y={tick.y + 4}
                    textAnchor="end"
                  >
                    {tick.label}
                  </text>
                </g>
              ))}

              {/* X-axis tick marks and labels */}
              {INPUT_SIZES.map((size, index) => (
                <g key={`x-tick-${size}`}>
                  <line
                    className="runtime-growth-x-tick"
                    x1={xPositions[index]}
                    x2={xPositions[index]}
                    y1={PLOT_BOTTOM}
                    y2={PLOT_BOTTOM + 6}
                  />
                  <text
                    className="runtime-growth-axis-tick"
                    x={xPositions[index]}
                    y={PLOT_BOTTOM + 27}
                    textAnchor="middle"
                  >
                    {formatNumber(size)}
                  </text>
                </g>
              ))}

              <line
                className="runtime-growth-axis-line"
                x1={MARGIN.left}
                x2={MARGIN.left}
                y1={MARGIN.top}
                y2={PLOT_BOTTOM}
              />
              <line
                className="runtime-growth-axis-line"
                x1={MARGIN.left}
                x2={CHART_WIDTH - MARGIN.right}
                y1={PLOT_BOTTOM}
                y2={PLOT_BOTTOM}
              />

              <text
                className="runtime-growth-axis-title"
                x={23}
                y={MARGIN.top + PLOT_HEIGHT / 2}
                textAnchor="middle"
                transform={`rotate(-90 23 ${MARGIN.top + PLOT_HEIGHT / 2})`}
              >
                Runtime (ms)
              </text>
              <text
                className="runtime-growth-axis-title"
                x={MARGIN.left + PLOT_WIDTH / 2}
                y={CHART_HEIGHT - 16}
                textAnchor="middle"
              >
                Input size (elements)
              </text>

              {/* Connect only neighbouring measured sizes: missing data stays a gap. */}
              {plottedSeries.map((series) =>
                series.points.slice(0, -1).map((point, index) => {
                  const nextPoint = series.points[index + 1];
                  if (!point || !nextPoint) return null;

                  return (
                    <line
                      key={`${series.algorithm.slug}-segment-${index}`}
                      className="runtime-growth-series-line"
                      x1={point.x}
                      y1={point.y}
                      x2={nextPoint.x}
                      y2={nextPoint.y}
                      stroke={series.color}
                    />
                  );
                })
              )}

              {/* Each point exposes the underlying median on hover. */}
              {plottedSeries.map((series) =>
                series.points.map((point, index) => {
                  if (!point) return null;

                  const tooltipLines = [
                    series.algorithm.name,
                    `${formatNumber(point.size)} elements`,
                    `Median: ${formatRuntime(point.runtime)}`,
                    Number.isFinite(point.result.minMs)
                      ? `Minimum: ${formatRuntime(point.result.minMs)}`
                      : null,
                    Number.isFinite(point.result.maxMs)
                      ? `Maximum: ${formatRuntime(point.result.maxMs)}`
                      : null,
                    Number.isFinite(point.result.trials)
                      ? `Trials: ${point.result.trials}`
                      : null,
                  ].filter(Boolean).join("\n");

                  return (
                    <circle
                      key={`${series.algorithm.slug}-point-${index}`}
                      className="runtime-growth-point"
                      cx={point.x}
                      cy={point.y}
                      r="5"
                      fill={series.color}
                      stroke={series.color}
                    >
                      <title>{tooltipLines}</title>
                    </circle>
                  );
                })
              )}
            </svg>
          </div>

          <div className="runtime-growth-legend" aria-label="Algorithm legend">
            {plottedSeries.map((series) => (
              <div className="runtime-growth-legend-item" key={series.algorithm.slug}>
                <span
                  className="runtime-growth-legend-swatch"
                  style={{ backgroundColor: series.color }}
                  aria-hidden="true"
                />
                <span>{series.algorithm.name}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <p className="runtime-growth-chart-note">
        The chart uses saved results only; untested sizes are not treated as zero.
        For stronger comparisons, keep the random seed and trial count consistent
        across runs. Each point represents the median measured runtime, not a Big O estimate.
      </p>

      {measurementsHiddenByLogScale > 0 && (
        <p className="runtime-growth-chart-note runtime-growth-chart-note-warning">
          {measurementsHiddenByLogScale} zero-runtime measurement(s) are hidden on the
          logarithmic scale because log(0) is undefined.
        </p>
      )}
    </section>
  );
}
