import { Link } from "react-router-dom";

import PageHeader from "../components/PageHeader";
import SectionLabel from "../components/SectionLabel";

const steps = [
  {
    number: "01",
    title: "Generate",
    description:
      "Generate numerical datasets containing the required number of elements. Use a reproducible generation method so that the experiments can be repeated.",
    detail: "INPUT PREPARATION",
  },
  {
    number: "02",
    title: "Execute",
    description:
      "Run each sorting algorithm against the same dataset. Give every algorithm a fresh copy so that one algorithm's sorted output does not affect another algorithm's test.",
    detail: "ALGORITHM EXECUTION",
  },
  {
    number: "03",
    title: "Measure",
    description:
      "Measure sorting time with a high-resolution timer. Start the timer immediately before the sorting operation and stop it immediately after the operation completes.",
    detail: "RUNTIME CAPTURE",
  },
  {
    number: "04",
    title: "Validate",
    description:
      "Verify that the output is sorted correctly and retains all the original elements. Perform these checks outside the timed interval.",
    detail: "CORRECTNESS CHECK",
  },
  {
    number: "05",
    title: "Compare",
    description:
      "Repeat measurements, summarize the observed runtimes, and compare the algorithms across the different input sizes.",
    detail: "EMPIRICAL COMPARISON",
  },
  {
    number: "06",
    title: "Analyze",
    description:
      "Compare measured performance with theoretical Big O complexity and use the results to identify the strongest and weakest performers under the tested conditions.",
    detail: "RESULTS EVALUATION",
  },
];

const inputSizes = [
  {
    number: "01",
    size: "10,000",
    label: "SMALLER DATASET",
    description:
      "Establish a baseline for measuring algorithm performance.",
  },
  {
    number: "02",
    size: "50,000",
    label: "MEDIUM DATASET",
    description:
      "Observe how execution time changes as the input increases.",
  },
  {
    number: "03",
    size: "100,000",
    label: "LARGER DATASET",
    description:
      "Evaluate scalability and the impact of larger inputs.",
  },
];

const variables = [
  {
    title: "Independent variables",
    description:
      "The selected sorting algorithm and the number of input elements.",
    tag: "INPUT",
  },
  {
    title: "Dependent variable",
    description:
      "The measured execution time of the sorting operation, recorded in milliseconds.",
    tag: "OUTPUT",
  },
  {
    title: "Controlled conditions",
    description:
      "Use equivalent input data, the same JavaScript implementations, consistent timing boundaries, and the same test environment.",
    tag: "CONTROL",
  },
  {
    title: "Correctness criteria",
    description:
      "The result must be in ascending order and preserve the original input elements, including duplicates.",
    tag: "VALIDATION",
  },
];

const measurementRules = [
  {
    number: "01",
    title: "Prepare before timing",
    description:
      "Generate the dataset and create the working copy before starting the timer.",
  },
  {
    number: "02",
    title: "Measure the sort",
    description:
      "Use performance.now() to measure elapsed time with sub-millisecond precision where supported.",
  },
  {
    number: "03",
    title: "Repeat the experiment",
    description:
      "Perform three recorded trials per algorithm and input size, then report the median. Additional trials may be needed to investigate noisy results.",
  },
  {
    number: "04",
    title: "Validate after timing",
    description:
      "Check sorted order and element preservation after stopping the timer so validation cost is not included in the sorting runtime.",
  },
];

const environmentItems = [
  {
    label: "OPERATING SYSTEM",
    description:
      "Record the operating system used for the experiment.",
  },
  {
    label: "PROCESSOR & MEMORY",
    description:
      "Record the processor model and available RAM where known.",
  },
  {
    label: "RUNTIME ENVIRONMENT",
    description:
      "Record the browser and version used to execute the JavaScript.",
  },
  {
    label: "EXPERIMENT DATE",
    description:
      "Record when the benchmark was run.",
  },
];

function Methodology() {
  return (
    <main className="page methodology-page">

      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <PageHeader
        number="02"
        label="METHODOLOGY"
        title={
          <>
            From input
            <br />
            <span>to evidence.</span>
          </>
        }
        subtitle="A controlled experimental process for evaluating six sorting algorithms, measuring runtime, and comparing empirical performance with theoretical computational complexity."
      />


      {/* =====================================
          RESEARCH OBJECTIVE
      ===================================== */}

      <section className="methodology-intro-block">

        <div className="methodology-intro-copy">

          <SectionLabel>
            01 / RESEARCH OBJECTIVE
          </SectionLabel>

          <h2>
            One experiment.
            <br />
            <span>Six approaches.</span>
          </h2>

          <p>
            The purpose of this experiment is to investigate how
            the execution time of different sorting algorithms
            changes as the amount of input data increases.
          </p>

          <p>
            By testing Bubble Sort, Quick Sort, Selection Sort,
            Heap Sort, Insertion Sort, and Merge Sort, the
            experiment will provide practical evidence for
            comparing their performance and theoretical
            time complexity.
          </p>

          <Link
            to="/algorithms"
            className="methodology-text-link"
          >
            Explore the algorithms
            <span>↗</span>
          </Link>

        </div>


        <aside className="methodology-objective-card">

          <span className="methodology-objective-label">
            CENTRAL QUESTION
          </span>

          <h3>
            How does increasing input size affect sorting
            performance?
          </h3>

          <div className="methodology-objective-divider" />

          <span className="methodology-objective-label">
            EVIDENCE
          </span>

          <div className="methodology-evidence-list">

            <div>
              <span>01</span>
              <p>Measured runtime</p>
            </div>

            <div>
              <span>02</span>
              <p>Performance graphs</p>
            </div>

            <div>
              <span>03</span>
              <p>Complexity comparison</p>
            </div>

          </div>

        </aside>

      </section>


      {/* =====================================
          EXPERIMENTAL PROCESS
      ===================================== */}

      <section className="methodology-process-section">

        <div className="methodology-section-header">

          <SectionLabel>
            02 / EXPERIMENTAL PROCESS
          </SectionLabel>

          <div className="methodology-heading-grid">

            <h2>
              A repeatable
              <br />
              <span>process.</span>
            </h2>

            <p>
              Each experiment follows the same general workflow,
              from preparing the input data to evaluating the
              results against the expected behaviour of the
              sorting algorithms.
            </p>

          </div>

        </div>


        <div className="methodology-timeline">

          {steps.map((step) => (
            <article
              className="timeline-item"
              key={step.number}
            >

              <div className="timeline-number">
                {step.number}
              </div>

              <div className="timeline-content">

                <span className="timeline-detail">
                  {step.detail}
                </span>

                <h3>
                  {step.title}
                </h3>

                <p>
                  {step.description}
                </p>

              </div>

              <div
                className="timeline-arrow"
                aria-hidden="true"
              >
                ↗
              </div>

            </article>
          ))}

        </div>

      </section>


      {/* =====================================
          DATASET SIZES
      ===================================== */}

      <section className="methodology-datasets">

        <SectionLabel>
          03 / DATASET CONFIGURATION
        </SectionLabel>

        <div className="methodology-heading-grid">

          <h2>
            Three sizes.
            <br />
            <span>One comparison.</span>
          </h2>

          <p>
            The assignment specifies three input sizes. Testing
            each algorithm at each size will help reveal how
            its measured runtime changes as the input grows.
          </p>

        </div>


        <div className="methodology-dataset-grid">

          {inputSizes.map((dataset) => (
            <article
              className="methodology-dataset-card"
              key={dataset.number}
            >

              <div className="methodology-dataset-top">

                <span>
                  {dataset.number}
                </span>

                <span>
                  ENTRIES
                </span>

              </div>

              <strong>
                {dataset.size}
              </strong>

              <span className="methodology-dataset-label">
                {dataset.label}
              </span>

              <p>
                {dataset.description}
              </p>

              <div className="methodology-dataset-line" />

            </article>
          ))}

        </div>


        <div className="methodology-dataset-note">

          <span className="methodology-note-symbol">
            i
          </span>

          <p>
            For a fair comparison, every algorithm should receive
            the same original dataset for a given trial, using a
            separate working copy for each sort. Input generation
            must happen outside the timed operation.
          </p>

        </div>

      </section>


      {/* =====================================
          VARIABLES AND CONTROLS
      ===================================== */}

      <section className="methodology-variables">

        <SectionLabel>
          04 / EXPERIMENTAL VARIABLES
        </SectionLabel>


        <div className="methodology-heading-grid">

          <h2>
            Control the
            <br />
            <span>conditions.</span>
          </h2>

          <p>
            Identifying the measured variables and controlled
            conditions makes it easier to interpret the results
            and repeat the experiment consistently.
          </p>

        </div>


        <div className="methodology-variable-grid">

          {variables.map((item) => (
            <article
              className="methodology-variable-card"
              key={item.title}
            >

              <span className="methodology-variable-tag">
                {item.tag}
              </span>

              <h3>
                {item.title}
              </h3>

              <p>
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </section>


      {/* =====================================
          RUNTIME MEASUREMENT
      ===================================== */}

      <section className="methodology-measurement">

        <SectionLabel>
          05 / RUNTIME MEASUREMENT
        </SectionLabel>


        <div className="methodology-heading-grid">

          <h2>
            Measure the
            <br />
            <span>right operation.</span>
          </h2>

          <p>
            Runtime should represent the sorting operation itself,
            rather than the additional work required to prepare the
            input or validate the output.
          </p>

        </div>


        <div className="methodology-measurement-grid">

          {measurementRules.map((rule) => (
            <article
              className="methodology-measurement-card"
              key={rule.number}
            >

              <span className="measurement-number">
                {rule.number}
              </span>

              <h3>
                {rule.title}
              </h3>

              <p>
                {rule.description}
              </p>

            </article>
          ))}

        </div>


        <div className="methodology-code-example">

          <div className="methodology-code-header">
            <span className="methodology-code-dot" />
            <span>benchmark.js</span>
          </div>

          <pre>
            <code>{`const workingArray = [...baseDataset];

const start = performance.now();

const sortedArray = sortFunction(workingArray);

const elapsed = performance.now() - start;

// Validate outside the timed interval.
const isCorrect = validateSortedResult(
  baseDataset,
  sortedArray
);`}</code>
          </pre>

          <p>
            Illustrative timing workflow. The final implementation
            will connect this pattern to the actual sorting
            functions, input generator, and correctness validator.
          </p>

        </div>

      </section>


      {/* =====================================
          VALIDATION AND RELIABILITY
      ===================================== */}

      <section className="methodology-validation">

        <SectionLabel>
          06 / CORRECTNESS & RELIABILITY
        </SectionLabel>


        <div className="methodology-heading-grid">

          <h2>
            Fast is not
            <br />
            <span>enough.</span>
          </h2>

          <p>
            An algorithm should not be considered successful
            simply because it finishes quickly. Its result must
            also be correct.
          </p>

        </div>


        <div className="methodology-validation-grid">

          <article>

            <div className="validation-icon">
              <span>01</span>
            </div>

            <h3>
              Sorted order
            </h3>

            <p>
              Every element must be less than or equal to the
              element that follows it.
            </p>

            <code>
              result[i] ≤ result[i + 1]
            </code>

          </article>


          <article>

            <div className="validation-icon">
              <span>02</span>
            </div>

            <h3>
              Element preservation
            </h3>

            <p>
              The result must contain exactly the same elements
              as the input, including duplicates.
            </p>

            <code>
              Same values, same counts
            </code>

          </article>


          <article>

            <div className="validation-icon">
              <span>03</span>
            </div>

            <h3>
              Repeatability
            </h3>

            <p>
              Repeated trials and recorded experimental settings
              help identify inconsistent or noisy measurements.
            </p>

            <code>
              Report median runtime
            </code>

          </article>

        </div>

      </section>


      {/* =====================================
          EXPERIMENTAL ENVIRONMENT
      ===================================== */}

      <section className="methodology-environment">

        <SectionLabel>
          07 / EXPERIMENTAL ENVIRONMENT
        </SectionLabel>


        <div className="methodology-heading-grid">

          <h2>
            Document the
            <br />
            <span>environment.</span>
          </h2>

          <p>
            Runtime can vary between computers and JavaScript
            environments. Recording the environment makes the
            findings easier to interpret and reproduce.
          </p>

        </div>


        <div className="methodology-environment-list">

          {environmentItems.map((item, index) => (
            <article
              className="environment-row"
              key={item.label}
            >

              <span className="environment-number">
                0{index + 1}
              </span>

              <span className="environment-label">
                {item.label}
              </span>

              <p>
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </section>


      {/* =====================================
          LIMITATIONS
      ===================================== */}

      <section className="methodology-limitations">

        <SectionLabel>
          08 / LIMITATIONS
        </SectionLabel>


        <div className="methodology-heading-grid">

          <h2>
            Understand
            <br />
            <span>the results.</span>
          </h2>

          <p>
            Experimental findings describe performance under the
            conditions actually tested. They should not be treated
            as universal runtime guarantees.
          </p>

        </div>


        <div className="methodology-limitations-grid">

          <article>

            <span>01</span>

            <h3>
              System load
            </h3>

            <p>
              Other applications and background tasks can affect
              execution time.
            </p>

          </article>


          <article>

            <span>02</span>

            <h3>
              Input ordering
            </h3>

            <p>
              Already sorted, reversed, random, or nearly sorted
              inputs can affect different algorithms differently.
            </p>

          </article>


          <article>

            <span>03</span>

            <h3>
              Runtime environment
            </h3>

            <p>
              Browser optimizations and hardware differences can
              influence measured execution times.
            </p>

          </article>


          <article>

            <span>04</span>

            <h3>
              Algorithmic complexity
            </h3>

            <p>
              Big O describes growth as input size increases;
              it does not determine exact runtime in milliseconds.
            </p>

          </article>

        </div>

      </section>


      {/* =====================================
          RESULTS CTA
      ===================================== */}

      <section className="methodology-cta">

        <SectionLabel>
          NEXT / EXPERIMENT
        </SectionLabel>

        <h2>
          From method
          <br />
          <span>to measurement.</span>
        </h2>

        <p>
          The next step is to execute the algorithms, collect
          runtime measurements, and visualize the results.
        </p>

        <Link
          to="/results"
          className="primary-button"
        >
          Open Runtime Laboratory
          <span>→</span>
        </Link>

      </section>

    </main>
  );
}

export default Methodology;