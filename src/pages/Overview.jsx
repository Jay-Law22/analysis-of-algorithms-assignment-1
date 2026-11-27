import { Link } from "react-router-dom";

import SectionLabel from "../components/SectionLabel";
import AlgorithmCard from "../components/AlgorithmCard";

import algorithms from "../data/algorithms";

function Overview() {
  return (
    <>

      {/* =====================================
          HERO
      ===================================== */}

      <section className="hero">

        <div className="hero-eyebrow">
          ANALYSIS OF ALGORITHMS · MODULE 01
        </div>

        <h1>
          SORT.
          <br />
          <span>MEASURE.</span>
          <br />
          ANALYZE.
        </h1>

        <p className="hero-description">
          An empirical study of sorting algorithms,
          runtime performance, and computational complexity.
        </p>

        <Link
          to="/algorithms"
          className="primary-button"
        >
          Explore the Algorithms
          <span>→</span>
        </Link>


        {/* ALGORITHM NETWORK */}

        <div className="algorithm-network">

        <Link
          to="/algorithms/quick-sort"
          className="network-label label-top"
          aria-label="Explore Quick Sort"
        >
          <span>QUICK SORT</span>
          <span className="network-label-arrow">↗</span>
        </Link>

        <Link
          to="/algorithms/bubble-sort"
          className="network-label label-left-top"
          aria-label="Explore Bubble Sort"
        >
          <span>BUBBLE</span>
          <span className="network-label-arrow">↗</span>
        </Link>

        <Link
          to="/algorithms/selection-sort"
          className="network-label label-left-bottom"
          aria-label="Explore Selection Sort"
        >
          <span>SELECTION</span>
          <span className="network-label-arrow">↗</span>
        </Link>

        <Link
          to="/algorithms/merge-sort"
          className="network-label label-right-top"
          aria-label="Explore Merge Sort"
        >
          <span>MERGE</span>
          <span className="network-label-arrow">↗</span>
        </Link>

        <Link
          to="/algorithms/heap-sort"
          className="network-label label-right-bottom"
          aria-label="Explore Heap Sort"
        >
          <span>HEAP</span>
          <span className="network-label-arrow">↗</span>
        </Link>

        <Link
          to="/algorithms/insertion-sort"
          className="network-label label-bottom"
          aria-label="Explore Insertion Sort"
        >
          <span>INSERTION</span>
          <span className="network-label-arrow">↗</span>
        </Link>

          <div className="network-line line-left-top" />
          <div className="network-line line-left-bottom" />
          <div className="network-line line-right-top" />
          <div className="network-line line-right-bottom" />

          <div className="network-line line-top" />
          <div className="network-line line-bottom" />

          <div className="network-core">

            <div className="network-core-inner">

              <div className="core-symbol">
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="core-text">
                A()
              </div>

            </div>

          </div>

          <div className="connection-dot dot-left-top" />
          <div className="connection-dot dot-left-bottom" />
          <div className="connection-dot dot-right-top" />
          <div className="connection-dot dot-right-bottom" />

        </div>

      </section>


      {/* =====================================
          STATS
      ===================================== */}

      <section className="stats-strip">

        <div className="stat-card">
          <span className="stat-number">
            06
          </span>

          <span className="stat-title">
            Sorting Algorithms
          </span>
        </div>

        <div className="stat-card">
          <span className="stat-number">
            03
          </span>

          <span className="stat-title">
            Input Sizes
          </span>
        </div>

        <div className="stat-card">
          <span className="stat-number">
            O
          </span>

          <span className="stat-title">
            Complexity Analysis
          </span>
        </div>

        <div className="stat-description">

          <span className="stat-description-title">
            THE EXPERIMENT
          </span>

          <p>
            Measure how the runtime of different sorting
            algorithms changes as the amount of data increases.
          </p>

        </div>

      </section>


      {/* =====================================
          INTRO
      ===================================== */}

      <section className="intro-section">

        <SectionLabel>
          01 / THE EXPERIMENT
        </SectionLabel>

        <div className="intro-grid">

          <div className="intro-title">

            <h2>
              How does an
              <br />
              algorithm
              <br />
              <span>behave?</span>
            </h2>

          </div>

          <div className="intro-copy">

            <p>
              This project explores the performance of
              six different sorting algorithms through
              practical experimentation.
            </p>

            <p>
              Each algorithm will be tested using
              increasingly larger datasets and its
              execution time will be measured.
            </p>

            <Link
              to="/methodology"
              className="text-button"
            >
              Read the methodology
              <span>↗</span>
            </Link>

          </div>

        </div>


        {/* DATASETS */}

        <div className="dataset-container">

          <div className="dataset-item">
            <span className="dataset-index">
              01
            </span>

            <strong>
              10,000
            </strong>

            <small>
              ENTRIES
            </small>
          </div>

          <div className="dataset-connector" />

          <div className="dataset-item">
            <span className="dataset-index">
              02
            </span>

            <strong>
              50,000
            </strong>

            <small>
              ENTRIES
            </small>
          </div>

          <div className="dataset-connector" />

          <div className="dataset-item">
            <span className="dataset-index">
              03
            </span>

            <strong>
              100,000
            </strong>

            <small>
              ENTRIES
            </small>
          </div>

        </div>

      </section>


      {/* =====================================
          ALGORITHM PREVIEW
      ===================================== */}

      <section className="algorithms-preview">

        <div className="preview-inner">

          <SectionLabel>
            02 / ALGORITHMS
          </SectionLabel>

          <div className="preview-heading">

            <h2>
              Six approaches.
              <br />
              <span>One comparison.</span>
            </h2>

            <p>
              Six sorting algorithms will be implemented,
              tested, and compared using the same
              experimental conditions.
            </p>

          </div>

          <div className="algorithm-grid">

            {algorithms.map((algorithm) => (
              <AlgorithmCard
                key={algorithm.slug}
                algorithm={algorithm}
              />
            ))}

          </div>

          <div className="preview-footer">

            <Link
              to="/algorithms"
              className="outline-dark-button"
            >
              Explore all algorithms
              <span>→</span>
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="overview-cta">

        <SectionLabel>
          READY / 03
        </SectionLabel>

        <h2>
          Let's see
          <br />
          <span>what the data says.</span>
        </h2>

        <Link
          to="/results"
          className="primary-button"
        >
          Open Runtime Lab
          <span>→</span>
        </Link>

      </section>

    </>
  );
}

export default Overview;