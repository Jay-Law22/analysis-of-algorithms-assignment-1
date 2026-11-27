import { useState } from "react";
import {
  Link,
  Navigate,
  useParams,
} from "react-router-dom";

import SectionLabel from "../components/SectionLabel";
import SortVisualizer from "../components/SortVisualizer";

import algorithms from "../data/algorithms";
import sortingRegistry from "../algorithms/sortingRegistry";

import "./AlgorithmDetail.css";

const SAMPLE_INPUT = [8, 3, 5, 4, 7, 6, 1, 2];

function AlgorithmDetail() {
  const { slug } = useParams();

  const algorithm = algorithms.find(
    (item) => item.slug === slug
  );

  const implementation = sortingRegistry[slug];

  const [copied, setCopied] = useState(false);
  const [runResult, setRunResult] = useState(null);

  if (!algorithm || !implementation) {
    return <Navigate to="/algorithms" replace />;
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(
        implementation.source.trim()
      );

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
      window.alert(
        "Clipboard access was unavailable. Select and copy the code manually."
      );
    }
  }

  function runExample() {
    const input = [...SAMPLE_INPUT];

    const start = performance.now();

    const output = implementation.sort(input);

    const elapsed = performance.now() - start;

    setRunResult({
      input,
      output,
      elapsed,
    });
  }

  const videoUrl = algorithm.videoId
    ? `https://www.youtube-nocookie.com/embed/${algorithm.videoId}`
    : null;

  return (
    <main className="algorithm-detail-page">

      {/* ====================================
          ALGORITHM HERO
      ==================================== */}

      <section className="algorithm-detail-hero">

        <div className="algorithm-breadcrumb">

          <Link to="/">
            Overview
          </Link>

          <span>/</span>

          <Link to="/algorithms">
            Algorithms
          </Link>

          <span>/</span>

          <span>
            {algorithm.name}
          </span>

        </div>


        <SectionLabel>
          {algorithm.number} / SORTING ALGORITHM
        </SectionLabel>


        <div className="algorithm-hero-grid">

          <div>

            <h1 className="algorithm-detail-title">
              {algorithm.name}
              <br />
              <span>
                {algorithm.tagline}
              </span>
            </h1>

            <p className="algorithm-detail-intro">
              {algorithm.intro}
            </p>

            <div className="algorithm-hero-actions">

              <a
                href="#visualizer"
                className="detail-primary-button"
              >
                Try the visualizer
                <span>↓</span>
              </a>

              <a
                href="#implementation"
                className="detail-text-link"
              >
                View implementation
                <span>↗</span>
              </a>

            </div>

          </div>


          <aside className="algorithm-hero-aside">

            <span className="algorithm-aside-label">
              AVERAGE TIME COMPLEXITY
            </span>

            <strong>
              {algorithm.averageCase}
            </strong>

            <p>
              Average-case time complexity
            </p>

            <div className="algorithm-aside-divider" />

            <span className="algorithm-aside-label">
              AUXILIARY SPACE
            </span>

            <strong className="aside-space-value">
              {algorithm.spaceComplexity}
            </strong>

          </aside>

        </div>

      </section>


      {/* ====================================
          COMPLEXITY FACTS
      ==================================== */}

      <section className="algorithm-facts">

        <div className="algorithm-fact">
          <span>BEST CASE</span>
          <strong>{algorithm.bestCase}</strong>
        </div>

        <div className="algorithm-fact">
          <span>AVERAGE CASE</span>
          <strong>{algorithm.averageCase}</strong>
        </div>

        <div className="algorithm-fact">
          <span>WORST CASE</span>
          <strong>{algorithm.worstCase}</strong>
        </div>

        <div className="algorithm-fact">
          <span>STABLE</span>
          <strong>{algorithm.stable}</strong>
        </div>

      </section>


      {/* ====================================
          HOW IT WORKS
      ==================================== */}

      <section className="algorithm-explanation">

        <div className="algorithm-section-heading">

          <SectionLabel>
            01 / HOW IT WORKS
          </SectionLabel>

          <h2>
            Understand the
            <br />
            <span>approach.</span>
          </h2>

        </div>


        <div className="algorithm-explanation-grid">

          <div className="algorithm-steps">

            {algorithm.howItWorks.map((step, index) => (
              <article
                className="algorithm-step"
                key={step}
              >

                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p>
                  {step}
                </p>

              </article>
            ))}

          </div>


          <aside className="algorithm-use-card">

            <span>
              WHEN TO USE IT
            </span>

            <p>
              {algorithm.useCases}
            </p>

            <div className="algorithm-use-divider" />

            <span>
              IN-PLACE SORTING
            </span>

            <p>
              {algorithm.inPlace}
            </p>

          </aside>

        </div>

      </section>


      {/* ====================================
          VISUALIZER
      ==================================== */}

      <section
        className="algorithm-visualizer-section"
        id="visualizer"
      >

        <SectionLabel>
          02 / INTERACTIVE VISUALIZATION
        </SectionLabel>


        <div className="algorithm-section-heading">

          <h2>
            See it
            <br />
            <span>in action.</span>
          </h2>

          <p>
            Step through the algorithm, watch the array change,
            and follow the explanation of every operation.
          </p>

        </div>


        <SortVisualizer algorithm={algorithm} />

      </section>


      {/* ====================================
          CODE IMPLEMENTATION
      ==================================== */}

      <section
        className="algorithm-code-section"
        id="implementation"
      >

        <SectionLabel>
          03 / JAVASCRIPT IMPLEMENTATION
        </SectionLabel>


        <div className="algorithm-section-heading">

          <h2>
            Read the code.
            <br />
            <span>Run the logic.</span>
          </h2>

          <p>
            This is the actual JavaScript implementation used
            by the application. Copy it into your own JavaScript
            module or use the example runner below.
          </p>

        </div>


        <div className="code-panel">

          <div className="code-panel-header">

            <div className="code-file-label">
              <span className="code-file-dot" />
              {algorithm.slug}.js
            </div>

            <button
              type="button"
              className="copy-code-button"
              onClick={copyCode}
            >
              {copied ? "Copied ✓" : "Copy code ↗"}
            </button>

          </div>


          <pre className="algorithm-code">
            <code>
              {implementation.source.trim()}
            </code>
          </pre>


          <div className="code-runner">

            <div>
              <span className="code-runner-label">
                EXAMPLE INPUT
              </span>

              <p>
                [{SAMPLE_INPUT.join(", ")}]
              </p>
            </div>


            <button
              type="button"
              className="run-example-button"
              onClick={runExample}
            >
              Run Example
              <span>▶</span>
            </button>

          </div>


          {runResult && (
            <div className="run-result" aria-live="polite">

              <span className="code-runner-label">
                SORTED OUTPUT
              </span>

              <p className="sorted-output">
                [{runResult.output.join(", ")}]
              </p>

              <span className="execution-time">
                Example execution: {runResult.elapsed.toFixed(4)} ms
              </span>

            </div>
          )}

        </div>

      </section>


      {/* ====================================
          COMPLEXITY AND CHARACTERISTICS
      ==================================== */}

      <section className="algorithm-characteristics">

        <SectionLabel>
          04 / COMPLEXITY & CHARACTERISTICS
        </SectionLabel>


        <div className="algorithm-section-heading">

          <h2>
            Theoretical
            <br />
            <span>performance.</span>
          </h2>

          <p>
            Complexity describes how resource requirements grow
            as the input increases. These theoretical bounds
            complement, but do not replace, experimental results.
          </p>

        </div>


        <div className="characteristics-grid">

          <article>
            <span>TIME / BEST</span>
            <strong>{algorithm.bestCase}</strong>
          </article>

          <article>
            <span>TIME / AVERAGE</span>
            <strong>{algorithm.averageCase}</strong>
          </article>

          <article>
            <span>TIME / WORST</span>
            <strong>{algorithm.worstCase}</strong>
          </article>

          <article>
            <span>AUXILIARY SPACE</span>
            <strong>{algorithm.spaceComplexity}</strong>
          </article>

        </div>


        <div className="characteristics-detail-grid">

          <article>

            <span>ADVANTAGES</span>

            {algorithm.advantages.map((item) => (
              <p key={item}>
                <span className="characteristic-marker">+</span>
                {item}
              </p>
            ))}

          </article>


          <article>

            <span>LIMITATIONS</span>

            {algorithm.limitations.map((item) => (
              <p key={item}>
                <span className="characteristic-marker">−</span>
                {item}
              </p>
            ))}

          </article>

        </div>

      </section>


      {/* ====================================
          VIDEO EXPLANATION
      ==================================== */}

      <section className="algorithm-video-section">

        <SectionLabel>
          05 / VIDEO EXPLANATION
        </SectionLabel>


        <div className="algorithm-section-heading">

          <h2>
            Learn it
            <br />
            <span>visually.</span>
          </h2>

          <p>
            A supplementary video can reinforce the written
            explanation and interactive demonstration.
          </p>

        </div>


        {videoUrl ? (
          <div className="algorithm-video-frame">

            <iframe
              src={videoUrl}
              title={`${algorithm.name} video explanation`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />

          </div>
        ) : (
          <div className="algorithm-video-placeholder">

            <div className="video-placeholder-icon">
              ▶
            </div>

            <span>
              VIDEO RESOURCE / NOT CONFIGURED
            </span>

            <h3>
              {algorithm.name}
            </h3>

            <p>
              Add a selected YouTube video ID to this algorithm's
              entry in <code>src/data/algorithms.js</code> to
              enable the embedded video.
            </p>

          </div>
        )}

      </section>


      {/* ====================================
          BOTTOM NAVIGATION
      ==================================== */}

      <section className="algorithm-detail-footer">

        <Link
          to="/algorithms"
          className="back-to-algorithms"
        >
          ← All algorithms
        </Link>

        <Link
          to={`/algorithms/${
            algorithms[
              (algorithms.findIndex(
                (item) => item.slug === slug
              ) + 1) % algorithms.length
            ].slug
          }`}
          className="next-algorithm-link"
        >

          <span>
            NEXT ALGORITHM
          </span>

          <strong>
            {algorithms[
              (algorithms.findIndex(
                (item) => item.slug === slug
              ) + 1) % algorithms.length
            ].name}

            <span> ↗</span>
          </strong>

        </Link>

      </section>

    </main>
  );
}

export default AlgorithmDetail;