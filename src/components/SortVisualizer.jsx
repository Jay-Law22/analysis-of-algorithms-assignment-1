import { useEffect, useMemo, useState } from "react";
import createSortTrace from "../algorithms/createSortTrace";

const DEFAULT_VALUES = [8, 3, 5, 4, 7, 6, 1, 2];

function SortVisualizer({ algorithm }) {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = useMemo(
    () => createSortTrace(algorithm.slug, values),
    [algorithm.slug, values]
  );

  const currentStep =
    steps[Math.min(stepIndex, steps.length - 1)];

  const maximum = Math.max(...currentStep.array, 1);

  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, [steps]);

useEffect(() => {
  if (!isPlaying) {
    return undefined;
  }

  const timer = window.setInterval(() => {
    setStepIndex((current) =>
      Math.min(current + 1, steps.length - 1)
    );
  }, 650);

  return () => window.clearInterval(timer);
}, [isPlaying, steps.length]);

useEffect(() => {
  if (isPlaying && stepIndex >= steps.length - 1) {
    setIsPlaying(false);
  }
}, [isPlaying, stepIndex, steps.length]);

  const togglePlayback = () => {
    if (stepIndex >= steps.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
      return;
    }

    setIsPlaying((playing) => !playing);
  };

  const goBackward = () => {
    setIsPlaying(false);
    setStepIndex((current) => Math.max(0, current - 1));
  };

  const goForward = () => {
    setIsPlaying(false);
    setStepIndex((current) =>
      Math.min(steps.length - 1, current + 1)
    );
  };

  const reset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  const shuffle = () => {
    const nextValues = Array.from(
      { length: 8 },
      (_, index) => index + 1
    );

    for (let i = nextValues.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [nextValues[i], nextValues[j]] = [
        nextValues[j],
        nextValues[i],
      ];
    }

    setIsPlaying(false);
    setValues(nextValues);
    setStepIndex(0);
  };

  return (
    <div className="visualizer-card">

      <div className="visualizer-header">

        <div>
          <span className="visualizer-kicker">
            LIVE SIMULATION
          </span>

          <h3>
            {algorithm.name}
          </h3>
        </div>

        <span className="visualizer-step-count">
          STEP {stepIndex + 1} / {steps.length}
        </span>

      </div>


      {/* ARRAY BARS */}

      <div
        className="visualizer-stage"
        aria-label={`Array visualization for ${algorithm.name}`}
      >

        <div className="visualizer-bars">

          {currentStep.array.map((value, index) => {
            const isActive = currentStep.active.includes(index);
            const isSorted = currentStep.sorted.includes(index);

            const classes = [
              "visualizer-bar-track",
              isActive ? "is-active" : "",
              isSorted ? "is-sorted" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <div
                className={classes}
                key={index}
                title={`Position ${index + 1}: ${value}`}
              >

                <span className="visualizer-value">
                  {value}
                </span>

                <div
                  className={`visualizer-bar ${
                    currentStep.action === "pivot" && isActive
                      ? "is-pivot"
                      : ""
                  }`}
                  style={{
                    height: `${Math.max(
                      16,
                      (value / maximum) * 155
                    )}px`,
                  }}
                />

                <span className="visualizer-index">
                  {index + 1}
                </span>

              </div>
            );
          })}

        </div>

      </div>


      {/* OPERATION EXPLANATION */}

      <div
        className="visualizer-message"
        aria-live="polite"
      >

        <span className="visualizer-action">
          {currentStep.action.replace("-", " ")}
        </span>

        <p>
          {currentStep.message}
        </p>

      </div>


      {/* CONTROLS */}

      <div className="visualizer-controls">

        <button
          type="button"
          className="visualizer-control secondary"
          onClick={goBackward}
          disabled={stepIndex === 0}
          aria-label="Previous step"
        >
          ←
        </button>

        <button
          type="button"
          className="visualizer-control play"
          onClick={togglePlayback}
        >
          {isPlaying ? "Pause" : (
            stepIndex >= steps.length - 1
              ? "Replay"
              : "Play"
          )}

          <span>
            {isPlaying ? "Ⅱ" : "▶"}
          </span>
        </button>

        <button
          type="button"
          className="visualizer-control secondary"
          onClick={goForward}
          disabled={stepIndex >= steps.length - 1}
          aria-label="Next step"
        >
          →
        </button>

        <button
          type="button"
          className="visualizer-control reset"
          onClick={reset}
        >
          Reset
        </button>

        <button
          type="button"
          className="visualizer-control shuffle"
          onClick={shuffle}
        >
          Shuffle
        </button>

      </div>


      {/* PROGRESS */}

      <div className="visualizer-progress">

        <div
          className="visualizer-progress-fill"
          style={{
            width: `${
              ((stepIndex + 1) / steps.length) * 100
            }%`,
          }}
        />

      </div>

    </div>
  );
}

export default SortVisualizer;