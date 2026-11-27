import AlgorithmCard from "../components/AlgorithmCard";
import PageHeader from "../components/PageHeader";

import algorithms from "../data/algorithms";

function Algorithms() {
  return (
    <main className="page">

      <PageHeader
        number="01"
        label="ALGORITHMS"
        title={
          <>
            Six algorithms.
            <br />
            <span>Six approaches.</span>
          </>
        }
        subtitle="Each algorithm will be implemented independently and evaluated using the same input sizes and experimental conditions."
      />


      <section className="page-section">
        <div className="algorithm-page-grid">

          {algorithms.map((algorithm) => (
            <AlgorithmCard
              key={algorithm.slug}
              algorithm={algorithm}
            />
          ))}

        </div>
      </section>
    </main>
  );
}

export default Algorithms;